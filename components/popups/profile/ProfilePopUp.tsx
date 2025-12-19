"use client";
import useAuthorization from "@/hooks/use-authorization";
import styles from "./profile-pop-up.module.scss";
import { useEffect, useRef } from "react";
import CloseButton from "@/components/buttons/CloseButton";
import GradientButton from "@/components/buttons/GradientButton";
import useLoader from "@/hooks/use-loader";
import authService from "@/api/services/authorizationService";
import toast from "react-hot-toast";
import { ERROR_MESSAGES } from "@/config/error";
import { usePathname, useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { motion } from "motion/react";
import { Role } from "@/api/services/serviceTypes";

interface Props {
    onClose: () => void;
}

export default function ProfilePopUp(props: Props) {
    const auth = useAuthorization();
    const popUpRef = useRef<HTMLDivElement>(null);
    const loader = useLoader();
    const pathname = usePathname();
    const router = useRouter();
    const user = auth.getUser();

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                popUpRef.current &&
                e.target instanceof Node &&
                !popUpRef.current.contains(e.target)
            ) {
                props.onClose();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function handleClickProfile() {
        props.onClose();
        router.push(ROUTES.profile.href);
    }

    async function handleClickLogout() {
        loader.showLoader(true);

        const response = await authService.loguot();
        if (response.typeResponse === "SUCCESS") {
            if (pathname === ROUTES.profile.href) {
                router.push(ROUTES.home.href);
            }
            auth.logout();
            props.onClose();
        } else {
            toast.error(ERROR_MESSAGES[response.data.code]);
        }
        loader.showLoader(false);
    }

    async function handleClickAdmin() {
        props.onClose();
        router.push(ROUTES.admin.href);
    }

    if (user) {
        return (
            <motion.div
                initial={{ x: 500 }}
                animate={{ x: 0 }}
                exit={{ x: 500 }}
                transition={{ duration: 0.2 }}
                style={{ originX: "right", originY: "top" }}
                ref={popUpRef}
                className={styles.popUp}
            >
                <CloseButton
                    onClick={props.onClose}
                    className={styles.closeBtn}
                    position={{ right: 6, top: 6 }}
                />
                <p className={styles.welcomeText}>
                    Ласкаво просимо, {user.name}!
                </p>
                <GradientButton
                    title={ROUTES.profile.title}
                    onClick={handleClickProfile}
                    className={styles.btn}
                />
                {user.role.includes(Role.ADMIN) && (
                    <GradientButton
                        title={ROUTES.admin.title}
                        onClick={handleClickAdmin}
                        className={styles.btn}
                    />
                )}
                <GradientButton
                    title="Вихід"
                    onClick={handleClickLogout}
                    className={styles.btn}
                />
            </motion.div>
        );
    }

    return null;
}
