import { User } from "@/api/services/serviceTypes";
import { useAppDispatch, useAppSelector } from "@/utils/redux/redux-hooks";
import { setLogin, setLogout } from "@/utils/redux/slices/login-slice";

export default function useAuthorization() {
    const dispatch = useAppDispatch();
    const loginState = useAppSelector((state) => state.login);

    const login = (user: User) => {
        dispatch(setLogin(user));
        console.log("Logined");
    };

    const logout = () => {
        dispatch(setLogout());
        console.log("Logout");
    };

    const isLogined = () => {
        return loginState.isLogined;
    };

    return { login, logout, isLogined };
}
