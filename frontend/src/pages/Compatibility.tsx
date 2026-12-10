import { useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { useForm, FieldErrors } from "react-hook-form";
import { enqueueSnackbar } from "notistack";

import CompatibilityDisplay from "../components/Displays/CompatibilityDisplay";
import LinearIndeterminate from "../components/LinearIndeterminate";
import PageTitle from "../components/Layout/PageTitle";

import { validateSingleUsername } from "../Utils";

import {
    CompatibilityFormValues,
    CompatibilityResponse,
    CompatibilityQuery,
} from "../types/CompatibilityTypes";

const backend = import.meta.env.VITE_BACKEND_URL;

const isQueryEqual = (
    previousQuery: CompatibilityQuery,
    currentQuery: CompatibilityQuery,
): boolean => {
    if (
        previousQuery.username_1 === currentQuery.username_2 &&
        previousQuery.username_2 === currentQuery.username_1
    ) {
        return true;
    }
    if (previousQuery.username_1 !== currentQuery.username_1) {
        return false;
    }
    if (previousQuery.username_2 !== currentQuery.username_2) {
        return false;
    }

    return true;
};

const Compatibility = () => {
    const [previousQuery, setPreviousQuery] = useState<CompatibilityQuery>({
        username_1: "",
        username_2: "",
    });

    const [compatibility, setCompatibility] =
        useState<null | CompatibilityResponse>(null);
    const [gettingCompatibility, setGettingCompatibility] = useState(false);

    const getCompatibility = async (username1: string, username2: string) => {
        const currentQuery = {
            username_1: username1,
            username_2: username2,
        };
        if (isQueryEqual(previousQuery, currentQuery)) {
            enqueueSnackbar("Identical user query", {
                variant: "info",
            });
            return;
        }

        setGettingCompatibility(true);
        setCompatibility(null);
        try {
            const response = await axios.post(
                `${backend}/api/get-compatibility`,
                { currentQuery },
            );
            setCompatibility(response.data.data);
            setPreviousQuery(currentQuery);
        } catch (error: unknown) {
            if (axios.isAxiosError(error) && error.response?.data?.message) {
                console.error(error.response.data.message);
                enqueueSnackbar(error.response.data.message, {
                    variant: "error",
                });
            } else {
                console.error(error);
                enqueueSnackbar("Internal server error", {
                    variant: "error",
                });
            }
        }
        setGettingCompatibility(false);
    };

    const form = useForm<CompatibilityFormValues>({
        defaultValues: {
            username1: "",
            username2: "",
        },
    });
    const { register, handleSubmit, watch } = form;
    const watchUsername1 = watch("username1");
    const watchUsername2 = watch("username2");

    const onSubmit = (formData: CompatibilityFormValues) => {
        const usernameValidation1 = validateSingleUsername(formData.username1);
        if (usernameValidation1.status === "error") {
            enqueueSnackbar(usernameValidation1.message, {
                variant: "error",
            });
            return;
        }

        const usernameValidation2 = validateSingleUsername(formData.username2);
        if (usernameValidation2.status === "error") {
            enqueueSnackbar(usernameValidation2.message, {
                variant: "error",
            });
            return;
        }

        if (usernameValidation1.username === usernameValidation2.username) {
            enqueueSnackbar("Usernames must be different", {
                variant: "error",
            });
            return;
        }

        getCompatibility(
            usernameValidation1.username,
            usernameValidation2.username,
        );
    };

    const onError = (errors: FieldErrors<CompatibilityFormValues>) => {
        console.log("Form errors", errors);
    };

    const canSubmit =
        !gettingCompatibility &&
        watchUsername1.trim() !== "" &&
        watchUsername2.trim() !== "";

    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Double Feature Compatibility</title>
            </Helmet>

            <PageTitle
                kicker="04 · Double Feature"
                title="Taste Compatibility"
                subtitle="Compare two Letterboxd profiles side by side to uncover shared favorites, polarizing splits, era overlap, and genre alignment."
            />

            {/* Dual Command Bar */}
            <div className="bg-[#1C1917] border border-[#302B26] rounded-2xl p-5 sm:p-6">
                <form
                    className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto] items-end gap-3.5"
                    onSubmit={handleSubmit(onSubmit, onError)}
                    noValidate
                >
                    <div className="flex flex-col gap-1.5">
                        <label
                            className="flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]"
                            htmlFor="username1"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#E05A47]" />
                            Profile One
                        </label>
                        <div className="relative flex items-center">
                            <span className="absolute left-3.5 text-sm font-mono-num text-[#786E64] select-none">
                                @
                            </span>
                            <input
                                id="username1"
                                className="w-full pl-8 pr-4 py-3 text-sm rounded-xl bg-[#25211E] border border-[#302B26] text-[#F3EDE4] placeholder-[#786E64] focus:outline-none focus:border-[#E05A47] transition-colors"
                                type="text"
                                placeholder="First username"
                                disabled={gettingCompatibility}
                                {...register("username1")}
                            />
                        </div>
                    </div>

                    <div className="hidden md:flex items-center justify-center pb-3 px-1">
                        <span className="text-xs font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                            vs
                        </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label
                            className="flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]"
                            htmlFor="username2"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#5BC489]" />
                            Profile Two
                        </label>
                        <div className="relative flex items-center">
                            <span className="absolute left-3.5 text-sm font-mono-num text-[#786E64] select-none">
                                @
                            </span>
                            <input
                                id="username2"
                                className="w-full pl-8 pr-4 py-3 text-sm rounded-xl bg-[#25211E] border border-[#302B26] text-[#F3EDE4] placeholder-[#786E64] focus:outline-none focus:border-[#5BC489] transition-colors"
                                type="text"
                                placeholder="Second username"
                                disabled={gettingCompatibility}
                                {...register("username2")}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#E05A47] text-[#141210] hover:bg-[#EE6C59] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                    >
                        {gettingCompatibility ? "Comparing..." : "Compare"}
                    </button>
                </form>
            </div>

            {gettingCompatibility && (
                <div className="max-w-md mx-auto my-16 flex flex-col items-center gap-4">
                    <p className="text-xs font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                        Calculating taste compatibility...
                    </p>
                    <div className="w-full">
                        <LinearIndeterminate />
                    </div>
                </div>
            )}

            {!gettingCompatibility && compatibility && (
                <div className="mt-10">
                    <CompatibilityDisplay compatibility={compatibility} />
                </div>
            )}
        </div>
    );
};

export default Compatibility;
