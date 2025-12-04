import styles from "./gradient-button.module.scss";
import { motion } from "motion/react";

interface Props {
    title: string;
    className?: string;
    onClick: () => void;
}

export default function GradientButton(props: Props) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={`${styles.btn} ${props.className}`}
            onClick={props.onClick}
        >
            {props.title}
        </motion.button>
    );
}
