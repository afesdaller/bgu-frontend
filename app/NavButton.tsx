import Link from "next/link";
import styles from "./nav-button.module.scss";

interface Props {
    href: string;
    title: string;
    prefixImg?: React.ReactNode;
}

export default function NavButton(props: Props) {
    return (
        <Link href={props.href} className={styles.btn}>
            {props.prefixImg && props.prefixImg}
            <span className={styles.title}>{props.title}</span>
        </Link>
    );
}
