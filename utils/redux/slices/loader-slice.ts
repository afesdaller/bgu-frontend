import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LoaderState {
    isShowed: {
        value: boolean;
        startFade: boolean;
        useBackground: boolean;
    };
}

const initialState: LoaderState = {
    isShowed: {
        value: true,
        startFade: false,
        useBackground: true,
    },
};

const loaderSlice = createSlice({
    name: "LoaderSlice",
    initialState,
    reducers: {
        setShowLoader: (
            state,
            action: PayloadAction<{
                value: boolean;
                startFade: boolean;
                useBackground: boolean;
            }>
        ) => {
            state.isShowed = action.payload;
            return state;
        },
    },
});

export const { setShowLoader } = loaderSlice.actions;
export default loaderSlice.reducer;
