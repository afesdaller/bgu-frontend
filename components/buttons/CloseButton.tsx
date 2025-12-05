import { IoMdCloseCircleOutline } from "react-icons/io";
import { motion } from "motion/react";
import styles from "./close-button.module.scss";

interface Props {
    onClick: () => void;
    position: {
        right: number;
        top: number;
    };
    className?: string;
}

export default function CloseButton(props: Props) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={styles.btn}
            onClick={props.onClick}
            style={{ right: props.position.right, top: props.position.top }}
        >
            <IoMdCloseCircleOutline className={props.className} />
        </motion.button>
    );
}
