import { NextRequest } from "next/server";
import { api, ENDPOINTS } from "../api";
import handleApiError from "../api-error-handler";

class AdminService {
    async verifyAdmin(cookie: string): Promise<boolean> {
        try {
            const result = await api.get(ENDPOINTS.verifyAdmin, {
                headers: { Cookie: cookie },
            });
            return result.status === 200 ? true : false;
        } catch (e) {
            handleApiError(e);
            return false;
        }
    }
}

const adminService = new AdminService();
export default adminService;
