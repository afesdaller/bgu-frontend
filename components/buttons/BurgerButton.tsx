"use client";
import { useEffect } from "react";
import styles from "./burger-button.module.scss";
import { useAppSelector } from "@/utils/redux/redux-hooks";
import { usePathname } from "next/navigation";
import useNavMenu from "@/hooks/use-nav-menu";

export default function BurgerButton() {
    const navMenuIsOpen = useAppSelector((state) => state.navMenu.isOpen);
    const { showNavMenu } = useNavMenu();
    const pathname = usePathname();

    useEffect(() => {
        showNavMenu(false);
    }, [pathname]);

    return (
        <button
            className={styles.btn}
            onClick={() => {
                showNavMenu(!navMenuIsOpen);
            }}
        >
            <div
                className={`${styles.element} ${navMenuIsOpen && styles.line1}`}
            ></div>
            <div
                className={`${styles.element} ${navMenuIsOpen && styles.line3}`}
            ></div>
            <div
                className={`${styles.element} ${navMenuIsOpen && styles.line2}`}
            ></div>
        </button>
    );
}
