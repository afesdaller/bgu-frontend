"use client";

import { useAppSelector } from "@/utils/redux/redux-hooks";
import styles from "./authorization-pop-up.module.scss";
import { useEffect, useRef, useState } from "react";
import usePopUp from "@/hooks/use-pop-up";
import { AnimatePresence, motion } from "motion/react";
import Login from "./Login";
import Registration from "./Registration";

export default function AuthorizationPopUp() {
    const authorizationIsOpen = useAppSelector(
        (state) => state.popUp.authorizationIsOpen
    );
    const popUpRef = useRef<HTMLDivElement>(null);
    const { showAuthorizationPopUp } = usePopUp();
    const [state, setState] = useState<"Login" | "Registration">("Login");

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                popUpRef.current &&
                e.target instanceof Node &&
                !popUpRef.current.contains(e.target)
            ) {
                showAuthorizationPopUp(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div>
            <AnimatePresence>
                {authorizationIsOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        ref={popUpRef}
                        layout
                        className={styles.popUp}
                    >
                        <AnimatePresence mode="wait">
                            {state === "Login" && (
                                <Login
                                    key="Login"
                                    onRegistrationClick={() =>
                                        setState("Registration")
                                    }
                                />
                            )}
                            {state === "Registration" && (
                                <Registration
                                    key="Registration"
                                    onBackClick={() => setState("Login")}
                                />
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
