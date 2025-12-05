import { ERROR_CODES } from "@/config/error";
import axios, { AxiosResponse } from "axios";

export default function handleApiError(error: unknown): ErrorResponse {
    const response: ErrorResponse = {
        statusCode: 500,
        data: { code: ERROR_CODES.SERVER_ERROR, message: "" },
        typeResponse: "ERROR",
    };
    if (axios.isAxiosError(error)) {
        if (error.response) {
            console.log("Status code:", error.response.status);
            console.log("Error data:", error.response.data);
            response.statusCode = error.response.status;
            response.data = error.response.data;
            return response;
        }
        console.error("Axios error data: undefined");
        response.statusCode = 0;
        response.data.code = "ERROR";
        response.data.message = "Axios error data: undefined";
    } else if (error instanceof Error) {
        console.error("Error:", error.message);
        response.statusCode = 0;
        response.data.code = "ERROR";
        response.data.message = `Error:, ${error.message}`;
    } else {
        console.error("Unknown error", error);
        response.statusCode = 0;
        response.data.code = "ERROR";
        response.data.message = `Unknown error:, ${error}`;
    }
    return response;
}

export function handleNotSuccessResponse<T, U>(
    response: AxiosResponse<T, U, object>
): ErrorResponse {
    const message = `Error with status code: ${response.status}`;
    console.error(message);
    return {
        typeResponse: "ERROR",
        statusCode: response.status,
        data: { code: "ERROR", message: message },
    };
}

export type ErrorResponse = {
    typeResponse: "ERROR";
    statusCode: number;
    data: {
        code: string;
        message: string;
    };
};
