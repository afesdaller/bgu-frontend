import Image from "next/image";
import styles from "./google-button.module.scss";
import { motion } from "motion/react";

interface Props {
    onClick: () => void;
}
export default function GoogleButton(props: Props) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={styles.btn}
            onClick={props.onClick}
        >
            <Image
                className={styles.logo}
                src="/logo/google.png"
                alt="google logo"
                width={25}
                height={25}
            />
            <p className={styles.text}>Продовжити через Google</p>
        </motion.button>
    );
}
