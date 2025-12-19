import { NextRequest, NextResponse } from "next/server";
import adminService from "./api/services/adminService";

export default async function proxy(req: NextRequest) {
    if (req.nextUrl.pathname.startsWith("/admin")) {
        const isAdmin = await adminService.verifyAdmin(req.cookies.toString());
        if (isAdmin) {
            return NextResponse.next();
        }
        return NextResponse.redirect(new URL(req.nextUrl.origin));
    }
}

export const config = {
    matcher: ["/admin/:path*"],
};
