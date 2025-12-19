import BurgerButton from "@/components/buttons/BurgerButton";
import styles from "./header.module.scss";
import ProfileButton from "@/components/buttons/ProfileButton";
import Search from "@/components/search/Search";
import LogoButton from "@/components/buttons/LogoButton";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.leftContainer}>
                <BurgerButton />
                <LogoButton />
            </div>
            <Search />
            <div className={styles.rightContainer}>
                <ProfileButton />
            </div>
        </header>
    );
}
