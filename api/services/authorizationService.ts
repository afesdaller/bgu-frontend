import { api, ENDPOINTS } from "../api";
import handleApiError, {
    ErrorResponse,
    handleNotSuccessResponse,
} from "../api-error-handler";
import { User, UserResponse } from "./serviceTypes";

class AuthorizationService {
    async getMe(): Promise<UserResponse | ErrorResponse> {
        try {
            const result = await api.get<User>(ENDPOINTS.me);
            if (result.status === 200) {
                console.log(result.data);
                return { user: result.data, typeResponse: "SUCCESS" };
            }
            return handleNotSuccessResponse(result);
        } catch (e) {
            return handleApiError(e);
        }
    }

    async googleRegistration(
        name: string
    ): Promise<UserResponse | ErrorResponse> {
        try {
            const result = await api.post<User>(ENDPOINTS.googleRegistration, {
                name: name,
            });
            if (result.status === 201) {
                console.log(result.data);
                return { user: result.data, typeResponse: "SUCCESS" };
            }
            return handleNotSuccessResponse(result);
        } catch (e) {
            return handleApiError(e);
        }
    }

    async emailLogin(
        email: string,
        password: string
    ): Promise<UserResponse | ErrorResponse> {
        try {
            const result = await api.post<User>(ENDPOINTS.emailLogin, {
                email,
                password,
            });
            if (result.status === 200) {
                console.log(result.data);
                return { user: result.data, typeResponse: "SUCCESS" };
            }
            return handleNotSuccessResponse(result);
        } catch (e) {
            return handleApiError(e);
        }
    }

    async emailRegistration(
        name: string,
        email: string,
        password: string
    ): Promise<UserResponse | ErrorResponse> {
        try {
            const result = await api.post<User>(ENDPOINTS.emailRegistration, {
                name,
                email,
                password,
            });
            if (result.status === 201) {
                console.log(result.data);
                return { user: result.data, typeResponse: "SUCCESS" };
            }
            return handleNotSuccessResponse(result);
        } catch (e) {
            return handleApiError(e);
        }
    }
}

const authService = new AuthorizationService();
export default authService;
