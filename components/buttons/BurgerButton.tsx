"use client";
import { useEffect } from "react";
import styles from "./burger-button.module.scss";
import { useAppDispatch, useAppSelector } from "@/utils/redux/redux-hooks";
import { setNavMenuIsOpen } from "@/utils/redux/slices/nav-menu-slice";
import { usePathname } from "next/navigation";

export default function BurgerButton() {
    const navMenuIsOpen = useAppSelector((state) => state.navMenu.isOpen);
    const dispatch = useAppDispatch();
    const pathname = usePathname();

    useEffect(() => {
        dispatch(setNavMenuIsOpen(false));
    }, [pathname]);

    return (
        <button
            className={styles.btn}
            onClick={() => {
                dispatch(setNavMenuIsOpen(!navMenuIsOpen));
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
