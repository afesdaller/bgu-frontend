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
import toast from "react-hot-toast";
import { ERROR_CODES, ERROR_MESSAGES } from "@/config/error";
import CloseButton from "@/components/buttons/CloseButton";
import usePopUp from "@/hooks/use-pop-up";

export default function UserNamePopUp() {
    const [showPopUp, setShowPopUp] = useState<boolean>(false);
    const [name, setName] = useState<{ value: string; validate: boolean }>({
        value: "",
        validate: false,
    });
    const searchParams = useSearchParams();
    const auth = useAuthorization();
    const popUp = usePopUp();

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
            const response = await authService.googleRegistration(name.value);
            if (response.typeResponse === "SUCCESS") {
                toast.success("Вітаємо! Реєстрація пройшла успішно");
                auth.login(response.user);
                setShowPopUp(false);
            } else {
                toast.error(ERROR_MESSAGES[response.data.code]);
                if (
                    response.data.code === ERROR_CODES.NOT_FOUND_GOOGLE_TMP_USER
                ) {
                    setShowPopUp(false);
                    popUp.showAuthorizationPopUp(true);
                }
            }
        } else {
            toast.error("Некоректні дані");
        }
    }

    function handleClose() {
        toast.error(
            "Не вдалось зареєструватися через Google, спробуйте ще раз"
        );
        setShowPopUp(false);
    }

    return (
        <div>
            {showPopUp && (
                <div className={styles.popUp}>
                    <CloseButton
                        className={styles.closeBtn}
                        onClick={handleClose}
                        position={{ right: 20, top: 20 }}
                    />
                    <p className={styles.title}>{"Введіть ім'я"}</p>
                    <AuthorizationInput
                        title="Ім'я"
                        type="text"
                        options={{
                            minLength: CONSTANTS.minNameLength,
                            maxLingth: CONSTANTS.maxNameLength,
                            regex: {
                                value: /^[a-zA-Zа-яА-ЯёЁіїІЇєЄґҐ0-9]+(?:\s[a-zA-Zа-яА-ЯёЁіїІЇєЄґҐ0-9]+)?$/,
                                error: "Допустимі символи: літери, цифри та один пробіл",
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
