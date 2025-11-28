import { ROUTES } from "@/config/routes";
import { redirect } from "next/navigation";

export default function Ratings() {
    return redirect(ROUTES.home.href);
}
