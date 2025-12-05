import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PopUpState {
    authorizationIsOpen: boolean;
}

const initialState: PopUpState = {
    authorizationIsOpen: false,
};

const popUpSlice = createSlice({
    name: "PopUpSlice",
    initialState,
    reducers: {
        setAuthorizationIsOpen: (state, action: PayloadAction<boolean>) => {
            state.authorizationIsOpen = action.payload;
            return state;
        },
    },
});

export const { setAuthorizationIsOpen } = popUpSlice.actions;
export default popUpSlice.reducer;
