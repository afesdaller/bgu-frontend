import { configureStore } from "@reduxjs/toolkit";
import navMenuSlice from "./slices/nav-menu-slice";
import popUpSlice from "./slices/popup-clice";
import loaderSlise from "./slices/loader-slice";
import loginSlice from "./slices/login-slice";

export const store = configureStore({
    reducer: {
        navMenu: navMenuSlice,
        popUp: popUpSlice,
        loader: loaderSlise,
        login: loginSlice,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
