"use client";
import authService from "@/api/services/authorizationService";
import useAuthorization from "@/hooks/use-authorization";
import useLoader from "@/hooks/use-loader";
import { useEffect } from "react";

export default function AuthChecker() {
    const { showLoader } = useLoader();
    const auth = useAuthorization();

    useEffect(() => {
        if (auth.isLogined()) {
            return;
        }
        authService.getMe().then((response) => {
            showLoader(false);
            if (response.typeResponse === "SUCCESS") {
                auth.login(response.user);
            }
        });
    }, []);
    return null;
}
