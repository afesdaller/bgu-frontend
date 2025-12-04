import { User } from "@/api/services/serviceTypes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LoginState {
    loginData: User | null;
    isLogined: boolean;
}

const initialState: LoginState = {
    loginData: null,
    isLogined: false,
};

const loginSlice = createSlice({
    name: "LoginSlice",
    initialState,
    reducers: {
        setLogin: (state, action: PayloadAction<User>) => {
            state.loginData = action.payload;
            state.isLogined = true;
            return state;
        },

        setLogout: (state) => {
            state.loginData = null;
            state.isLogined = false;
            return state;
        },
    },
});

export const { setLogin, setLogout } = loginSlice.actions;
export default loginSlice.reducer;
