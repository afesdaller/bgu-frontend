"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "./logo-button.module.scss";
import { motion } from "motion/react";

export default function LogoButton() {
    return (
        <motion.div whileTap={{ scale: 0.95 }}>
            <Link href="/">
                <Image
                    className={styles.logo}
                    src="/logo/BGU-logo.png"
                    alt="logo"
                    width={80}
                    height={80}
                    loading="eager"
                />
            </Link>
        </motion.div>
    );
}
