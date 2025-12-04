"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./nav-dropdown-button.module.scss";
import { LuFolder, LuFolderOpen } from "react-icons/lu";
import { useAppSelector } from "@/utils/redux/redux-hooks";

interface Props {
    title: string;
    children?: React.ReactNode;
}

export default function MenuButtonDropdown(props: Props) {
    const childrenRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const navMenuIsOpen = useAppSelector((state) => state.navMenu.isOpen);

    useEffect(() => {
        if (!navMenuIsOpen) {
            Promise.resolve().then(() => setIsOpen(false));
        }
    }, [navMenuIsOpen]);

    useEffect(() => {
        const el = childrenRef.current;
        if (!el) return;

        if (isOpen) {
            el.style.maxHeight = el.scrollHeight + "px";
        } else {
            el.style.maxHeight = "0px";
        }
    }, [isOpen]);

    return (
        <div className={`${styles.panel} ${isOpen ? styles.active : ""}`}>
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`${styles.btn} ${isOpen ? styles.active : ""}`}
            >
                <span className={styles.btnTitle}>{props.title} </span>
                {isOpen ? (
                    <LuFolderOpen className={styles.folderImg} />
                ) : (
                    <LuFolder className={styles.folderImg} />
                )}
            </button>
            <div ref={childrenRef} className={styles.childrenContainer}>
                {props.children}
            </div>
        </div>
    );
}
