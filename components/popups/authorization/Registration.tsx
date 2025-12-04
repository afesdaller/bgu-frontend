"use client";
import CloseButton from "@/components/buttons/CloseButton";
import styles from "./registration.module.scss";
import usePopUp from "@/hooks/use-pop-up";
import AuthorizationInput from "./AuthorizationInput";
import GradientButton from "@/components/buttons/GradientButton";
import { CONSTANTS } from "@/config/constants";
import { useState } from "react";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { motion } from "motion/react";
import authService from "@/api/services/authorizationService";
import useAuthorization from "@/hooks/use-authorization";
import useLoader from "@/hooks/use-loader";

type RegistrationData = {
    name?: { value: string; validate: boolean };
    email?: { value: string; validate: boolean };
    password?: { value: string; validate: boolean };
    confirmPassword?: { value: string; validate: boolean };
};

interface Props {
    onBackClick: () => void;
}
export default function Registration(props: Props) {
    const [data, setData] = useState<RegistrationData>({});
    const popUp = usePopUp();
    const auth = useAuthorization();
    const loader = useLoader();

    async function handleRegistration() {
        if (
            data.email?.validate &&
            data.name?.validate &&
            data.password?.validate &&
            data.confirmPassword?.validate
        ) {
            if (data.password.value === data.confirmPassword.value) {
                loader.showLoader(true, true);
                const response = await authService.emailRegistration(
                    data.name.value,
                    data.email.value,
                    data.password.value
                );
                if (response.typeResponse === "SUCCESS") {
                    auth.login(response.user);
                    popUp.showAuthorizationPopUp(false);
                }
                loader.showLoader(false);
            } else {
            }
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={styles.registration}
        >
            <CloseButton
                className={styles.closeBtn}
                onClick={() => popUp.showAuthorizationPopUp(false)}
            />
            <motion.button
                whileTap={{ scale: 0.95 }}
                className={styles.backBtn}
                onClick={props.onBackClick}
            >
                <IoArrowBackCircleOutline className={styles.backBtnIcon} />
            </motion.button>
            <p className={styles.title}>Реєстрація</p>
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
                    setData({ ...data, name: { value, validate } });
                }}
            />
            <AuthorizationInput
                title="Ел. пошта"
                type="email"
                options={{
                    regex: {
                        value: /^\S+@\S+\.\S+$/,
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
                options={{
                    minLength: CONSTANTS.minPasswordLength,
                    require: true,
                }}
                onValueChange={(value, validate) => {
                    setData({ ...data, password: { value, validate } });
                }}
            />
            <AuthorizationInput
                title="Підтвердіть Пароль"
                type="password"
                options={{ require: true }}
                onValueChange={(value, validate) => {
                    setData({ ...data, confirmPassword: { value, validate } });
                }}
            />
            <GradientButton
                title="Зареєструватися"
                className={styles.registrationBtn}
                onClick={handleRegistration}
            />
        </motion.div>
    );
}
