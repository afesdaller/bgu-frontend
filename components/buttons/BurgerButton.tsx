"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./burger-button.module.scss";
import { useAppDispatch, useAppSelector } from "@/utils/redux/redux-hooks";
import { setIsOpen } from "@/utils/redux/slices/nav-menu-slice";
import { usePathname } from "next/navigation";

export default function BurgerButton() {
    const navMenuIsOpen = useAppSelector((state) => state.navMenuState.isOpen);
    const dispatch = useAppDispatch();
    const pathname = usePathname();
    const previousPath = useRef(pathname);

    useEffect(() => {
        if (previousPath.current !== pathname) {
            previousPath.current = pathname;
            dispatch(setIsOpen(false));
        }
    }, [pathname]);

    return (
        <button
            className={styles.btn}
            onClick={() => {
                dispatch(setIsOpen(!navMenuIsOpen));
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
