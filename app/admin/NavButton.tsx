import Link from "next/link";
import styles from "./nav-button.module.scss";
interface Props {
    title: string;
    href: string;
}

export default function NavButton(props: Props) {
    return (
        <Link href={props.href} className={styles.btn}>
            <p className={styles.title}>{props.title}</p>
        </Link>
    );
}
