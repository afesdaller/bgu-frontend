import { api, ENDPOINTS } from "../api";
import handleApiError, {
    ErrorResponse,
    handleNotSuccessResponse,
} from "../api-error-handler";
import {
    PopUpTokenResponse,
    SuccessResponseType,
    User,
    UserResponse,
} from "./serviceTypes";

class UserService {
    async getMe(): Promise<UserResponse | ErrorResponse> {
        try {
            const result = await api.get<User>(ENDPOINTS.me);
            if (result.status === 200) {
                return { user: result.data, typeResponse: "SUCCESS" };
            }
            return handleNotSuccessResponse(result);
        } catch (e) {
            return handleApiError(e);
        }
    }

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
