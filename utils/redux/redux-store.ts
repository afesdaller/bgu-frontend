import { configureStore } from "@reduxjs/toolkit";
import navMenuState from "./slices/nav-menu-slice";
export const store = configureStore({
    reducer: {
        navMenuState: navMenuState,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
