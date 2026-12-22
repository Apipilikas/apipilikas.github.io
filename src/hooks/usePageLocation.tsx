import { useLocation } from "react-router-dom";
import { pages } from "../pages/config";

export default function usePageLocation() {
    const location = useLocation();

    return {
        page: pages.find(page => page.to == location.pathname),
        location
    }
}