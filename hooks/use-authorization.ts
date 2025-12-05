import { User } from "@/api/services/serviceTypes";
import { useAppDispatch, useAppSelector } from "@/utils/redux/redux-hooks";
import { setLogin, setLogout } from "@/utils/redux/slices/login-slice";
import toast from "react-hot-toast";

export default function useAuthorization() {
    const dispatch = useAppDispatch();
    const loginState = useAppSelector((state) => state.login);

    const login = (user: User) => {
        dispatch(setLogin(user));
        toast.success(`Ласкаво просимо, ${user.name}!`);
    };

    const logout = () => {
        dispatch(setLogout());
        toast.success("Ви успішно вийшли, до зустрічі!");
    };

    const isLogined = () => {
        return loginState.isLogined;
    };

    const getUser = () => {
        return loginState.user;
    };

    return { login, logout, isLogined, getUser };
}
