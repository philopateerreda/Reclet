import csv
import io
import os
import re
import shutil
import sys
import zipfile
from typing import Any, Dict, List, Sequence, Tuple

import pandas as pd

project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
repo_root = os.path.abspath(os.path.join(project_root, ".."))
sys.path.append(project_root)

from infra.custom_exceptions import UserProfileException, WatchlistEmptyException

GENRES = [
    "action",
    "adventure",
    "animation",
    "comedy",
    "crime",
    "documentary",
    "drama",
    "family",
    "fantasy",
    "history",
    "horror",
    "music",
    "mystery",
    "romance",
    "science_fiction",
    "tv_movie",
    "thriller",
    "war",
    "western",
]

DEFAULT_MOVIE_DATA_PATH = os.path.join(
    project_root, "data", "local", "movie_data.csv"
)
DEFAULT_USER_STATS_PATH = os.path.join(
    project_root, "data", "local", "user_statistics.csv"
)


def is_local_mode() -> bool:
    """
    Returns True when offline/local CSV mode should be used instead of Supabase/scraping.
    """
    flag = os.getenv("LOCAL_MODE", "").strip().lower()
    if flag in ("1", "true", "yes"):
        return True
    if flag in ("0", "false", "no"):
        return False

    required_env = ("SUPABASE_URL", "SUPABASE_KEY", "SUPABASE_HOST")
    return any(not os.getenv(var) for var in required_env)


def _normalize_title(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(title).lower().strip())


def _resolve_path(path_str: str) -> str:
    if os.path.isabs(path_str):
        return path_str
    return os.path.abspath(os.path.join(project_root, path_str))


def load_local_movie_data() -> pd.DataFrame:
    """
    Loads local movie metadata CSV and expands genre bitmasks into indicator columns.
    """
    movie_data_path = _resolve_path(
        os.getenv("LOCAL_MOVIE_DATA_PATH", DEFAULT_MOVIE_DATA_PATH)
    )
    if not os.path.exists(movie_data_path):
        raise FileNotFoundError(
            f"Local movie catalog not found at {movie_data_path}"
        )

    movie_data = pd.read_csv(movie_data_path)
    for i, genre in enumerate(reversed(GENRES)):
        movie_data[f"is_{genre}"] = movie_data["genres"].apply(
            lambda x: (int(x) >> i) & 1
        )

    movie_data["url"] = movie_data["url"].fillna("").astype("string")
    movie_data["title"] = movie_data["title"].fillna("").astype("string")
    movie_data["poster"] = movie_data["poster"].fillna("").astype("string")
    return movie_data


def load_local_user_statistics() -> pd.DataFrame:
    """
    Loads baseline user statistics CSV used for percentile calculations in local mode.
    """
    stats_path = _resolve_path(
        os.getenv("LOCAL_USER_STATS_PATH", DEFAULT_USER_STATS_PATH)
    )
    if os.path.exists(stats_path):
        return pd.read_csv(stats_path)

    return pd.DataFrame(
        [
            {
                "username": "baseline",
                "mean_user_rating": 3.5,
                "mean_letterboxd_rating": 3.45,
                "mean_letterboxd_rating_count": 85000,
            }
        ]
    )


def _read_profile_username(user_dir: str) -> str | None:
    profile_path = os.path.join(user_dir, "profile.csv")
    if not os.path.exists(profile_path):
        return None
    try:
        with open(profile_path, "r", encoding="utf-8", newline="") as f:
            reader = csv.DictReader(f)
            for row in reader:
                username = (row.get("Username") or "").strip()
                if username:
                    return username
    except Exception:
        return None
    return None


def _candidate_user_dirs() -> List[str]:
    dirs: List[str] = []

    local_users_root = os.path.join(repo_root, "local_users")
    if os.path.isdir(local_users_root):
        for entry in sorted(os.listdir(local_users_root)):
            sub = os.path.join(local_users_root, entry)
            if os.path.isdir(sub) and sub not in dirs:
                dirs.append(sub)

    env_dir = os.getenv("LOCAL_LETTERBOXD_DIR", "").strip()
    if env_dir:
        resolved = _resolve_path(env_dir)
        if os.path.isdir(resolved) and resolved not in dirs:
            dirs.append(resolved)

    default_dir = os.path.join(repo_root, "my_letterboxd")
    if os.path.isdir(default_dir) and default_dir not in dirs:
        dirs.append(default_dir)

    return dirs


def list_local_users() -> Sequence[str]:
    """
    Lists available local Letterboxd export usernames.
    """
    users: List[str] = []
    for d in _candidate_user_dirs():
        username = _read_profile_username(d) or os.path.basename(d)
        if username not in users:
            users.append(username)
    return sorted(users)


def find_local_user_dir(user: str) -> str | None:
    """
    Finds the local Letterboxd export directory matching the requested username.
    """
    target = user.strip().lower()
    if not target:
        return None

    dirs = _candidate_user_dirs()
    for d in dirs:
        profile_user = _read_profile_username(d)
        if profile_user and profile_user.lower() == target:
            return d
        if os.path.basename(d).lower() == target:
            return d

    if target in ("local", "me") and dirs:
        return dirs[0]

    return None


def _build_catalog_lookup(
    movie_data: pd.DataFrame,
) -> Tuple[Dict[Tuple[str, int], Tuple[int, str]], Dict[str, List[Tuple[int, int, str]]]]:
    by_title_year: Dict[Tuple[str, int], Tuple[int, str]] = {}
    by_title: Dict[str, List[Tuple[int, int, str]]] = {}

    for row in movie_data[["movie_id", "title", "release_year", "url"]].itertuples(
        index=False
    ):
        nt = _normalize_title(row.title)
        if not nt:
            continue
        yr = int(row.release_year)
        mid = int(row.movie_id)
        url = str(row.url)
        by_title_year.setdefault((nt, yr), (mid, url))
        by_title.setdefault(nt, []).append((yr, mid, url))

    return by_title_year, by_title


def _match_title_year(
    name: object,
    year_val: object,
    by_title_year: Dict[Tuple[str, int], Tuple[int, str]],
    by_title: Dict[str, List[Tuple[int, int, str]]],
) -> Tuple[int, str] | None:
    nt = _normalize_title(str(name or ""))
    if not nt:
        return None

    if pd.notna(year_val):
        try:
            yr = int(float(year_val))
        except (ValueError, TypeError):
            yr = None
    else:
        yr = None

    if yr is not None:
        exact = by_title_year.get((nt, yr))
        if exact is not None:
            return exact
        # Fall back to +-1 year for minor TMDB vs Letterboxd release year differences
        for cand_yr, mid, url in by_title.get(nt, []):
            if abs(cand_yr - yr) <= 1:
                return (mid, url)
        return None

    cands = by_title.get(nt, [])
    if len(cands) == 1:
        return (cands[0][1], cands[0][2])
    return None


def load_local_user_ratings(
    user: str,
    movie_data: pd.DataFrame | None = None,
    exclude_liked: bool = True,
) -> Tuple[pd.DataFrame, Sequence[int]]:
    """
    Loads rated and watched-unrated films from a local Letterboxd export directory.
    """
    user_dir = find_local_user_dir(user)
    if user_dir is None:
        raise UserProfileException(
            f"No local Letterboxd data found for '{user}'. Available local users: {', '.join(list_local_users()) or 'none'}"
        )

    ratings_path = os.path.join(user_dir, "ratings.csv")
    if not os.path.exists(ratings_path):
        raise UserProfileException(f"ratings.csv not found in {user_dir}")

    if movie_data is None:
        movie_data = load_local_movie_data()

    by_title_year, by_title = _build_catalog_lookup(movie_data)

    liked_keys = set()
    likes_path = os.path.join(user_dir, "likes", "films.csv")
    if not exclude_liked and os.path.exists(likes_path):
        likes_df = pd.read_csv(likes_path)
        for _, row in likes_df.iterrows():
            matched = _match_title_year(
                row.get("Name"), row.get("Year"), by_title_year, by_title
            )
            if matched:
                liked_keys.add(matched[0])

    ratings_df = pd.read_csv(ratings_path)
    records = []
    rated_ids = set()
    for _, row in ratings_df.iterrows():
        rating_val = row.get("Rating")
        if pd.isna(rating_val):
            continue
        matched = _match_title_year(
            row.get("Name"), row.get("Year"), by_title_year, by_title
        )
        if not matched:
            continue
        movie_id, url = matched
        if movie_id in rated_ids:
            continue
        rated_ids.add(movie_id)
        rec = {
            "movie_id": movie_id,
            "user_rating": float(rating_val),
            "url": url,
            "username": user,
        }
        if not exclude_liked:
            rec["liked"] = movie_id in liked_keys
        records.append(rec)

    user_df = pd.DataFrame(records)
    if len(user_df) < 5:
        raise UserProfileException(f"{user} has not rated enough movies")

    user_df["movie_id"] = user_df["movie_id"].astype("int")
    user_df["url"] = user_df["url"].astype("string")

    unrated: List[int] = []
    watched_path = os.path.join(user_dir, "watched.csv")
    if os.path.exists(watched_path):
        watched_df = pd.read_csv(watched_path)
        seen_unrated = set()
        for _, row in watched_df.iterrows():
            matched = _match_title_year(
                row.get("Name"), row.get("Year"), by_title_year, by_title
            )
            if matched and matched[0] not in rated_ids and matched[0] not in seen_unrated:
                seen_unrated.add(matched[0])
                unrated.append(matched[0])

    return user_df, unrated


def load_local_watchlist(
    user: str, movie_data: pd.DataFrame | None = None
) -> Sequence[str]:
    """
    Loads a user's watchlist from a local Letterboxd export directory.
    """
    user_dir = find_local_user_dir(user)
    if user_dir is None:
        raise WatchlistEmptyException(f"{user}'s watchlist is empty")

    watchlist_path = os.path.join(user_dir, "watchlist.csv")
    if not os.path.exists(watchlist_path):
        raise WatchlistEmptyException(f"{user}'s watchlist is empty")

    if movie_data is None:
        movie_data = load_local_movie_data()

    by_title_year, by_title = _build_catalog_lookup(movie_data)
    watchlist_df = pd.read_csv(watchlist_path)

    urls: List[str] = []
    seen = set()
    for _, row in watchlist_df.iterrows():
        matched = _match_title_year(
            row.get("Name"), row.get("Year"), by_title_year, by_title
        )
        if matched and matched[1] not in seen:
            seen.add(matched[1])
            urls.append(f"https://www.letterboxd.com{matched[1]}")

    if not urls:
        raise WatchlistEmptyException(f"{user}'s watchlist is empty")

    return urls


MAX_ZIP_BYTES = 25 * 1024 * 1024
MAX_UNCOMPRESSED_BYTES = 50 * 1024 * 1024
_ALLOWED_ZIP_FILES = {
    "profile.csv",
    "ratings.csv",
    "watched.csv",
    "watchlist.csv",
    "likes/films.csv",
}


def _sanitize_username(raw_name: str) -> str:
    cleaned = re.sub(r"[^a-z0-9_]+", "_", raw_name.strip().lower()).strip("_")
    cleaned = re.sub(r"_+", "_", cleaned)[:15].strip("_")
    if len(cleaned) < 2:
        return "uploaded_reel"
    return cleaned


def _username_from_zip_filename(filename: str) -> str:
    stem = os.path.splitext(os.path.basename(filename or ""))[0].strip()
    if stem.lower().startswith("letterboxd-"):
        stem = stem[len("letterboxd-") :]
    stem = re.sub(
        r"[-_](?:\d{4}[-_]?\d{2}[-_]?\d{2}(?:[-_]?\d{2,6})?(?:[-_]?utc)?|\d+[-_]?utc)$",
        "",
        stem,
        flags=re.IGNORECASE,
    )
    return _sanitize_username(stem)


def _username_from_profile_bytes(profile_bytes: bytes) -> str | None:
    try:
        text = profile_bytes.decode("utf-8-sig")
        reader = csv.DictReader(io.StringIO(text))
        for row in reader:
            val = (row.get("Username") or "").strip()
            if val and re.fullmatch(r"[a-zA-Z0-9_]{2,15}", val):
                return val
            if val:
                return _sanitize_username(val)
    except Exception:
        return None
    return None


def save_uploaded_letterboxd_zip(
    file_stream: Any,
    filename: str = "",
    movie_data: pd.DataFrame | None = None,
) -> Dict[str, Any]:
    """
    Validates and extracts a Letterboxd export .zip archive into local_users/ and verifies ratings match.
    """
    raw = file_stream.read(MAX_ZIP_BYTES + 1)
    if not raw:
        raise ValueError("Uploaded file is empty")
    if len(raw) > MAX_ZIP_BYTES:
        raise ValueError("Letterboxd .zip archive exceeds 25 MB limit")
    if not zipfile.is_zipfile(io.BytesIO(raw)):
        raise ValueError("Uploaded file is not a valid .zip archive")

    extracted_files: Dict[str, bytes] = {}
    with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
        total_uncompressed = 0
        members: List[Tuple[zipfile.ZipInfo, str]] = []
        for info in zf.infolist():
            if info.is_dir():
                continue
            member_name = info.filename.replace("\\", "/")
            if (
                member_name.startswith("/")
                or member_name.startswith("__MACOSX/")
                or "/__MACOSX/" in member_name
                or re.match(r"^[A-Za-z]:", member_name)
            ):
                continue
            parts = [p for p in member_name.split("/") if p not in ("", ".")]
            if any(p == ".." for p in parts):
                raise ValueError("Invalid path in .zip archive")
            if not parts:
                continue
            total_uncompressed += info.file_size
            if total_uncompressed > MAX_UNCOMPRESSED_BYTES:
                raise ValueError("Extracted archive exceeds 50 MB size limit")
            members.append((info, "/".join(parts)))

        ratings_prefixes = [
            norm.rsplit("/", 1)[0] if "/" in norm else ""
            for _, norm in members
            if norm.lower() == "ratings.csv" or norm.lower().endswith("/ratings.csv")
        ]
        if not ratings_prefixes:
            raise ValueError("Invalid Letterboxd export: ratings.csv not found in zip")

        prefix = min(ratings_prefixes, key=len)
        prefix_slash = f"{prefix}/" if prefix else ""

        for info, norm in members:
            if prefix_slash and not norm.startswith(prefix_slash):
                continue
            rel = norm[len(prefix_slash) :] if prefix_slash else norm
            rel_lower = rel.lower()
            if rel_lower in _ALLOWED_ZIP_FILES:
                extracted_files[rel_lower] = zf.read(info)

    if "ratings.csv" not in extracted_files:
        raise ValueError("Invalid Letterboxd export: ratings.csv not found in zip")

    username = None
    if "profile.csv" in extracted_files:
        username = _username_from_profile_bytes(extracted_files["profile.csv"])
    if not username:
        username = _username_from_zip_filename(filename)

    dir_slug = _sanitize_username(username)
    target_dir = os.path.join(repo_root, "local_users", dir_slug)
    os.makedirs(target_dir, exist_ok=True)

    for rel_path, content in extracted_files.items():
        dest = os.path.join(target_dir, *rel_path.split("/"))
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "wb") as f:
            f.write(content)

    try:
        if movie_data is None:
            movie_data = load_local_movie_data()
        user_df, _ = load_local_user_ratings(
            user=username, movie_data=movie_data, exclude_liked=True
        )
    except UserProfileException:
        shutil.rmtree(target_dir, ignore_errors=True)
        raise

    try:
        wl_urls = load_local_watchlist(user=username, movie_data=movie_data)
        wl_count = len(wl_urls)
    except WatchlistEmptyException:
        wl_count = 0

    return {
        "username": username,
        "rated_matched": int(len(user_df)),
        "watchlist_matched": int(wl_count),
    }
