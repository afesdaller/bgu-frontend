import { api, ENDPOINTS } from "../api";
import handleApiError, {
    ErrorResponse,
    handleNotSuccessResponse,
} from "../api-error-handler";
import { PopUpTokenResponse, SuccessResponseType } from "./serviceTypes";

class UserService {
    async checkPopUpToken(
        token: string,
        signal?: AbortSignal
    ): Promise<(PopUpTokenResponse & SuccessResponseType) | ErrorResponse> {
        try {
            const result = await api.get<PopUpTokenResponse>(
                ENDPOINTS.checkPopUpToken,
                {
                    params: {
                        popUpToken: token,
                    },
                    signal: signal,
                }
            );
            if (result.status === 200) {
                return {
                    ...result.data,
                    typeResponse: "SUCCESS",
                };
            }
            return handleNotSuccessResponse(result);
        } catch (e) {
            return handleApiError(e);
        }
    }
}

const userService = new UserService();

export default userService;
