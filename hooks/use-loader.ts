import { useAppDispatch } from "@/utils/redux/redux-hooks";
import { setShowLoader } from "@/utils/redux/slices/loader-slice";

export default function useLoader() {
    const dispatch = useAppDispatch();

    const showLoader = (
        value: boolean,
        startFade: boolean = true,
        useBackground: boolean = false
    ) => {
        dispatch(setShowLoader({ value, startFade, useBackground }));
    };

    return { showLoader };
}
