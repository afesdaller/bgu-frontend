import axios from "axios";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});
export const ENDPOINTS = {
    me: "/api/user/me",
    logout: "/api/auth/logout",
    googleRegistration: "/api/auth/google-registration",
    googleLogin: `${API_URL}/api/auth/google-login`,
    emailLogin: "/api/auth/email-login",
    emailRegistration: "/api/auth/email-registration",
    checkPopUpToken: "/api/user/check-pop-up-token",
    verifyAdmin: "/api/admin/verify",
};
