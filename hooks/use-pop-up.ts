import { useAppDispatch } from "@/utils/redux/redux-hooks";
import { setAuthorizationIsOpen } from "@/utils/redux/slices/popup-clice";

export default function usePopUp() {
    const dispatch = useAppDispatch();

    const showAuthorizationPopUp = (value: boolean) => {
        dispatch(setAuthorizationIsOpen(value));
    };

    return { showAuthorizationPopUp };
}
