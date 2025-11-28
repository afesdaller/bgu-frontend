import MenuButtonDropdown from "./NavDropdownButton";
import NavButton from "./NavButton";
import styles from "./nav-menu-content.module.scss";
import { CiCircleMinus } from "react-icons/ci";
import { ROUTES } from "@/config/routes";

export default function NavMenuContent() {
    return (
        <nav className={styles.menuContent}>
            <NavButton href={ROUTES.home.href} title={ROUTES.home.title} />
            <MenuButtonDropdown title="Рейтинги">
                <RaitingNavMenu />
            </MenuButtonDropdown>
            <NavButton
                href={ROUTES.library.href}
                title={ROUTES.library.title}
            />
            <NavButton
                href={ROUTES.collections.href}
                title={ROUTES.collections.title}
            />
            <NavButton href={ROUTES.news.href} title={ROUTES.news.title} />
            <NavButton
                href={ROUTES.userTop.href}
                title={ROUTES.userTop.title}
            />
        </nav>
    );
}

function RaitingNavMenu() {
    return (
        <div>
            <NavButton
                href={ROUTES.ratingAll.href}
                title={ROUTES.ratingAll.title}
                prefixImg={<CiCircleMinus />}
            />
            <NavButton
                href={ROUTES.ratingUserMajority.href}
                title={ROUTES.ratingUserMajority.title}
                prefixImg={<CiCircleMinus />}
            />
            <NavButton
                href={ROUTES.ratingNew.href}
                title={ROUTES.ratingNew.title}
                prefixImg={<CiCircleMinus />}
            />
        </div>
    );
}
