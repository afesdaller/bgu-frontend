"use client";
import userService from "@/api/services/userService";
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
        userService.getMe().then((response) => {
            showLoader(false);
            if (response.typeResponse === "SUCCESS") {
                auth.login(response.user);
            }
        });
    }, []);
    return null;
}
