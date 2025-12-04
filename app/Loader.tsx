"use client";
import { useAppSelector } from "@/utils/redux/redux-hooks";
import Image from "next/image";
import styles from "./loader.module.scss";
import { AnimatePresence, motion } from "motion/react";

export default function Loader() {
    const loaderIsShowed = useAppSelector((state) => state.loader.isShowed);
    return (
        <div>
            <AnimatePresence>
                {loaderIsShowed.value && (
                    <motion.div
                        initial={{ opacity: loaderIsShowed.startFade ? 0 : 1 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`${styles.loader} ${
                            loaderIsShowed.useBackground
                                ? styles.activeBackground
                                : ""
                        }`}
                    >
                        <Image
                            className={styles.logo}
                            src="/logo/BGU-logo.png"
                            alt="logo"
                            width={300}
                            height={300}
                            loading="eager"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
