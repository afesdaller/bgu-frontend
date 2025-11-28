"use client";
import { useAppSelector } from "@/utils/redux/redux-hooks";
import styles from "./nav-menu.module.scss";

interface Props {
    children?: React.ReactNode;
}

export default function NavMenu({ children }: Props) {
    const navMenuIsOpen = useAppSelector((state) => state.navMenuState.isOpen);
    return (
        <div>
            <div
                className={`${styles.menu} ${
                    navMenuIsOpen ? "" : styles.active
                }`}
            >
                {children}
            </div>
        </div>
    );
}
