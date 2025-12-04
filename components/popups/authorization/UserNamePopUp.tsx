"use client";
import { useEffect, useState } from "react";
import styles from "./user-name-pop-up.module.scss";
import AuthorizationInput from "./AuthorizationInput";
import GradientButton from "@/components/buttons/GradientButton";
import { CONSTANTS, POP_UP_NAMES } from "@/config/constants";
import { useSearchParams } from "next/navigation";
import userService from "@/api/services/userService";
import authService from "@/api/services/authorizationService";
import useAuthorization from "@/hooks/use-authorization";

export default function UserNamePopUp() {
    const [showPopUp, setShowPopUp] = useState<boolean>(false);
    const [name, setName] = useState<{ value: string; validate: boolean }>({
        value: "",
        validate: false,
    });
    const searchParams = useSearchParams();
    const auth = useAuthorization();

    useEffect(() => {
        const token = searchParams.get(POP_UP_NAMES.enterName);
        if (token) {
            userService.checkPopUpToken(token).then((response) => {
                if (response.typeResponse === "SUCCESS") {
                    setShowPopUp(response.isValide);
                }
            });
        }
    }, [searchParams]);

    async function handleRegistration() {
        if (name.validate) {
            setShowPopUp(false);
            const response = await authService.googleRegistration(name.value);
            if (response.typeResponse === "SUCCESS") {
                auth.login(response.user);
            }
        }
    }

    return (
        <div>
            {showPopUp && (
                <div className={styles.popUp}>
                    <p className={styles.title}>{"Введіть ім'я"}</p>
                    <AuthorizationInput
                        title="Ім'я"
                        type="text"
                        options={{
                            minLength: CONSTANTS.minNameLength,
                            maxLingth: CONSTANTS.maxNameLength,
                            regex: {
                                value: /^\S+(?:\s\S+)?$/,
                                error: "Лише один пробіл дозволено між словами імені",
                            },
                            require: true,
                        }}
                        onValueChange={(value, validate) => {
                            setName({ value, validate });
                        }}
                    />
                    <GradientButton
                        title="Продовжити реєстрацію"
                        className={styles.btn}
                        onClick={handleRegistration}
                    />
                </div>
            )}
        </div>
    );
}
