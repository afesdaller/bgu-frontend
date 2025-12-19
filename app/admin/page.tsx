import { ROUTES } from "@/config/routes";
import NavButton from "./NavButton";
import styles from "./page.module.scss";
export default function Admin() {
    return (
        <div className={styles.page}>
            <NavButton
                href={ROUTES.dbChange.href}
                title={ROUTES.dbChange.title}
            />
        </div>
    );
}
