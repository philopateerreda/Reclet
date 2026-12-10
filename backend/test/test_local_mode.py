import io
import json
import os
import shutil
import sys
import zipfile

from flask.testing import FlaskClient
import pytest

project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.append(project_root)

from main import app


@pytest.fixture
def client():
    """Configures Flask test client in local mode."""
    app.config["TESTING"] = True
    app.config["DISABLE_DB_WRITES"] = True

    with app.test_client() as client:
        yield client


def _base_query(include_watchlist: bool = True, allow_rewatches: bool = False):
    return {
        "currentQuery": {
            "usernames": ["philopateerr"],
            "model_type": "personalized",
            "genres": [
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
                "mystery",
                "romance",
                "science_fiction",
                "tv_movie",
                "thriller",
                "war",
                "western",
            ],
            "content_types": ["movie"],
            "min_release_year": 1920,
            "max_release_year": 2025,
            "min_runtime": 0,
            "max_runtime": 1200,
            "popularity": ["medium", "high"],
            "highly_rated": False,
            "include_watchlist": include_watchlist,
            "allow_rewatches": allow_rewatches,
        }
    }


class TestLocalMode:
    """Tests Flask API endpoints in local offline mode using my_letterboxd."""

    def test_base_and_users(self, client: FlaskClient) -> None:
        resp_root = client.get("/")
        assert resp_root.status_code == 200

        resp_users = client.get("/api/users")
        assert resp_users.status_code == 200
        data = resp_users.get_json()
        assert data["success"] is True
        assert "philopateerR" in data["data"]

    def test_get_recommendations_for_my_letterboxd(self, client: FlaskClient) -> None:
        response = client.post(
            "/api/get-recommendations",
            data=json.dumps(_base_query()),
            content_type="application/json",
        )
        assert response.status_code == 200
        body = response.get_json()
        assert body["success"] is True
        recs = body["data"]
        assert len(recs) > 0
        for rec in recs:
            assert rec["title"]
            assert rec["url"].startswith("/film/")
            assert rec["poster"] == ""
            assert 0.5 <= float(rec["predicted_rating"]) <= 5.0

    def test_get_recommendations_excluding_watchlist(self, client: FlaskClient) -> None:
        resp_wl = client.post(
            "/api/get-watchlist-picks",
            data=json.dumps(
                {
                    "currentQuery": {
                        "usernames": ["philopateerr"],
                        "overlap": "y",
                        "pickType": "recommendation",
                    }
                }
            ),
            content_type="application/json",
        )
        assert resp_wl.status_code == 200
        wl_urls = {item["url"] for item in resp_wl.get_json()["data"]}
        assert len(wl_urls) > 0

        resp_recs = client.post(
            "/api/get-recommendations",
            data=json.dumps(_base_query(include_watchlist=False)),
            content_type="application/json",
        )
        assert resp_recs.status_code == 200
        rec_urls = {item["url"] for item in resp_recs.get_json()["data"]}
        assert rec_urls.isdisjoint(wl_urls)

    def test_get_prediction_recommendations(self, client: FlaskClient) -> None:
        payload = {
            "currentPredictionQuery": {
                "username": "philopateerR",
                "prediction_list": [
                    "https://letterboxd.com/film/the-shawshank-redemption/",
                    "https://letterboxd.com/film/inception/",
                ],
            }
        }
        response = client.post(
            "/api/get-prediction-recommendations",
            data=json.dumps(payload),
            content_type="application/json",
        )
        assert response.status_code == 200
        preds = response.get_json()["data"]
        assert len(preds) == 2

    def test_get_statistics(self, client: FlaskClient) -> None:
        response = client.post(
            "/api/get-statistics",
            data=json.dumps({"username": "philopateerR"}),
            content_type="application/json",
        )
        assert response.status_code == 200
        stats = response.get_json()["data"]
        assert stats["simple_stats"]["user_rating"]["mean"] > 0
        assert len(stats["distribution"]["user_rating_values"]) >= 300
        assert "user_rating_percentile" in stats["percentiles"]

    def test_get_watchlist_random_and_info_routes(self, client: FlaskClient) -> None:
        resp_rand = client.post(
            "/api/get-watchlist-picks",
            data=json.dumps(
                {
                    "currentQuery": {
                        "usernames": ["philopateerR"],
                        "overlap": "y",
                        "pickType": "random",
                    }
                }
            ),
            content_type="application/json",
        )
        assert resp_rand.status_code == 200
        assert len(resp_rand.get_json()["data"]) > 0

        assert client.get("/api/get-frequently-asked-questions").status_code == 200
        assert client.get("/api/get-release-notes").status_code == 200
        assert client.get("/api/get-application-metrics").status_code == 200

    def test_get_compatibility(self, client: FlaskClient) -> None:
        response = client.post(
            "/api/get-compatibility",
            data=json.dumps(
                {
                    "currentQuery": {
                        "username_1": "philopateerR",
                        "username_2": "philopateerR",
                    }
                }
            ),
            content_type="application/json",
        )
        assert response.status_code == 200
        comp = response.get_json()["data"]
        assert comp["film_compatibility_score"] == 100
        assert comp["genre_compatibility_score"] == 100
        assert comp["era_compatibility_score"] == 100

    def test_runtime_filter_short_movies(self, client: FlaskClient) -> None:
        query = _base_query()
        query["currentQuery"]["min_runtime"] = 5
        query["currentQuery"]["max_runtime"] = 40
        query["currentQuery"]["popularity"] = ["low", "medium", "high"]
        response = client.post(
            "/api/get-recommendations",
            data=json.dumps(query),
            content_type="application/json",
        )
        assert response.status_code == 200
        recs = response.get_json()["data"]
        assert len(recs) > 0
        for rec in recs:
            assert rec["content_type"] == "movie"
            assert 5 <= int(rec["runtime"]) <= 40

    def test_runtime_filter_long_movies(self, client: FlaskClient) -> None:
        query = _base_query()
        query["currentQuery"]["min_runtime"] = 160
        query["currentQuery"]["max_runtime"] = 220
        response = client.post(
            "/api/get-recommendations",
            data=json.dumps(query),
            content_type="application/json",
        )
        assert response.status_code == 200
        recs = response.get_json()["data"]
        assert len(recs) > 0
        for rec in recs:
            assert 160 <= int(rec["runtime"]) <= 220

    def test_tv_shows_and_recent_2025_2026(self, client: FlaskClient) -> None:
        query = _base_query()
        query["currentQuery"]["content_types"] = ["tv"]
        query["currentQuery"]["min_release_year"] = 2025
        query["currentQuery"]["max_release_year"] = 2026
        response = client.post(
            "/api/get-recommendations",
            data=json.dumps(query),
            content_type="application/json",
        )
        assert response.status_code == 200
        recs = response.get_json()["data"]
        assert len(recs) > 0
        for rec in recs:
            assert rec["content_type"] == "tv"
            assert 2025 <= int(rec["release_year"]) <= 2026

        query_movies = _base_query()
        query_movies["currentQuery"]["content_types"] = ["movie"]
        query_movies["currentQuery"]["min_release_year"] = 2025
        query_movies["currentQuery"]["max_release_year"] = 2026
        resp_m = client.post(
            "/api/get-recommendations",
            data=json.dumps(query_movies),
            content_type="application/json",
        )
        assert resp_m.status_code == 200
        recs_m = resp_m.get_json()["data"]
        assert len(recs_m) > 0
        for rec in recs_m:
            assert rec["content_type"] == "movie"
            assert 2025 <= int(rec["release_year"]) <= 2026

    def test_upload_letterboxd_zip_flat_and_recommend(
        self, client: FlaskClient
    ) -> None:
        repo_root = os.path.abspath(os.path.join(project_root, ".."))
        my_lb = os.path.join(repo_root, "my_letterboxd")
        target_dir = os.path.join(repo_root, "local_users", "zip_test_user")

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.writestr(
                "profile.csv",
                "Date Joined,Username,Given Name\n2025-01-01,zip_test_user,Test\n",
            )
            for fname in ("ratings.csv", "watched.csv", "watchlist.csv"):
                zf.write(os.path.join(my_lb, fname), arcname=fname)
        buf.seek(0)

        try:
            resp = client.post(
                "/api/upload-letterboxd-zip",
                data={"file": (buf, "letterboxd-zip_test_user-2026.zip")},
                content_type="multipart/form-data",
            )
            assert resp.status_code == 200
            body = resp.get_json()
            assert body["success"] is True
            assert body["data"]["username"] == "zip_test_user"
            assert body["data"]["rated_matched"] >= 300
            assert body["data"]["watchlist_matched"] >= 50

            query = _base_query()
            query["currentQuery"]["usernames"] = ["zip_test_user"]
            rec_resp = client.post(
                "/api/get-recommendations",
                data=json.dumps(query),
                content_type="application/json",
            )
            assert rec_resp.status_code == 200
            assert len(rec_resp.get_json()["data"]) > 0
        finally:
            shutil.rmtree(target_dir, ignore_errors=True)

    def test_upload_letterboxd_zip_nested_no_profile(
        self, client: FlaskClient
    ) -> None:
        repo_root = os.path.abspath(os.path.join(project_root, ".."))
        my_lb = os.path.join(repo_root, "my_letterboxd")
        target_dir = os.path.join(repo_root, "local_users", "nested_demo")

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
            for fname in ("ratings.csv", "watched.csv"):
                zf.write(
                    os.path.join(my_lb, fname),
                    arcname=f"letterboxd-export/{fname}",
                )
        buf.seek(0)

        try:
            resp = client.post(
                "/api/upload-letterboxd-zip",
                data={"file": (buf, "letterboxd-nested_demo-2026-12-10-utc.zip")},
                content_type="multipart/form-data",
            )
            assert resp.status_code == 200
            body = resp.get_json()
            assert body["data"]["username"] == "nested_demo"
            assert body["data"]["rated_matched"] >= 300
        finally:
            shutil.rmtree(target_dir, ignore_errors=True)

    def test_upload_letterboxd_zip_rejects_invalid_archives(
        self, client: FlaskClient
    ) -> None:
        bad_bytes = io.BytesIO(b"not a zip archive")
        resp_bad = client.post(
            "/api/upload-letterboxd-zip",
            data={"file": (bad_bytes, "broken.zip")},
            content_type="multipart/form-data",
        )
        assert resp_bad.status_code == 400

        missing_ratings = io.BytesIO()
        with zipfile.ZipFile(missing_ratings, "w") as zf:
            zf.writestr("watched.csv", "Date,Name,Year\n")
        missing_ratings.seek(0)
        resp_missing = client.post(
            "/api/upload-letterboxd-zip",
            data={"file": (missing_ratings, "empty.zip")},
            content_type="multipart/form-data",
        )
        assert resp_missing.status_code == 400
