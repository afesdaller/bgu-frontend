import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NavMenuState {
    isOpen: boolean;
}

const initialState: NavMenuState = {
    isOpen: false,
};

const navMenuSlice = createSlice({
    name: "NavMenuSlice",
    initialState,
    reducers: {
        setNavMenuIsOpen: (state, action: PayloadAction<boolean>) => {
            state.isOpen = action.payload;
            return state;
        },
    },
});

export const { setNavMenuIsOpen } = navMenuSlice.actions;
export default navMenuSlice.reducer;
