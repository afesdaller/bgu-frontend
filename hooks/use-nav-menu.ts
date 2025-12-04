import { useAppDispatch } from "@/utils/redux/redux-hooks";
import { setNavMenuIsOpen } from "@/utils/redux/slices/nav-menu-slice";

export default function useNavMenu() {
    const dispatch = useAppDispatch();

    const showNavMenu = (value: boolean) => {
        dispatch(setNavMenuIsOpen(value));
    };

    return { showNavMenu };
}
