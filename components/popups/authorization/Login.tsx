"use client";
import { useState } from "react";
import AuthorizationInput from "./AuthorizationInput";
import styles from "./login.module.scss";
import GoogleButton from "./GoogleButton";
import GradientButton from "@/components/buttons/GradientButton";
import { ENDPOINTS } from "@/api/api";
import authService from "@/api/services/authorizationService";
import useAuthorization from "@/hooks/use-authorization";
import CloseButton from "@/components/buttons/CloseButton";
import usePopUp from "@/hooks/use-pop-up";
import { motion } from "motion/react";
import useLoader from "@/hooks/use-loader";
import toast from "react-hot-toast";
import { ERROR_MESSAGES } from "@/config/error";

type LoginData = {
    email?: { value: string; validate: boolean };
    password?: { value: string; validate: boolean };
};

interface Props {
    onRegistrationClick: () => void;
}

export default function Login(props: Props) {
    const [data, setData] = useState<LoginData>({});
    const auth = useAuthorization();
    const popUp = usePopUp();
    const loader = useLoader();

    async function handleLogin() {
        if (data.email?.validate && data.password?.validate) {
            loader.showLoader(true);
            const response = await authService.emailLogin(
                data.email.value,
                data.password.value
            );
            if (response.typeResponse === "SUCCESS") {
                auth.login(response.user);
                popUp.showAuthorizationPopUp(false);
            } else {
                toast.error(ERROR_MESSAGES[response.data.code]);
            }
            loader.showLoader(false);
        } else {
            toast.error("Некоректні дані");
        }
    }

    function handleGoogleButton() {
        window.location.href =
            ENDPOINTS.googleLogin + `?from=${window.location.pathname}`;
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={styles.login}
        >
            <CloseButton
                className={styles.closeBtn}
                onClick={() => popUp.showAuthorizationPopUp(false)}
                position={{ right: 20, top: 20 }}
            />
            <p className={styles.title}>Вхід</p>
            <AuthorizationInput
                title="Ел. пошта"
                type="email"
                options={{
                    regex: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.[a-zA-Z]{2,6}$/,
                        error: "Будь ласка, введіть правильну електронну пошту",
                    },
                    require: true,
                }}
                onValueChange={(value, validate) => {
                    setData({ ...data, email: { value, validate } });
                }}
            />
            <AuthorizationInput
                title="Пароль"
                type="password"
                options={{ require: true }}
                onValueChange={(value, validate) => {
                    setData({ ...data, password: { value, validate } });
                }}
            />
            <GradientButton
                title="Увійти"
                className={styles.loginBtn}
                onClick={handleLogin}
            />
            <GoogleButton onClick={handleGoogleButton} />
            <GradientButton
                title="Реєстрація"
                className={styles.registrationBtn}
                onClick={props.onRegistrationClick}
            />
        </motion.div>
    );
}
