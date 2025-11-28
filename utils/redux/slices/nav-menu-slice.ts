import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NavMenuState {
    isOpen: boolean;
}

const initialState: NavMenuState = {
    isOpen: false,
};

const navMenuState = createSlice({
    name: "NavMenuSlice",
    initialState,
    reducers: {
        setIsOpen: (state, action: PayloadAction<boolean>) => {
            state.isOpen = action.payload;
            return state;
        },
    },
});

export const { setIsOpen } = navMenuState.actions;
export default navMenuState.reducer;
