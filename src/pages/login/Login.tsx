import {useState, useEffect} from "react";
import * as UAParser from "ua-parser-js";
import {LoginCard} from "../../components/LoginCard.tsx";
import {AccessDeniedCard} from "../../components/AccessDeniedCard.tsx";

const Login = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkDevice = () => {
            const parser = new UAParser.UAParser();
            const deviceType = parser.getDevice().type;

            let mobileDetected = false;
            if (deviceType === "mobile" || deviceType === "tablet") mobileDetected = true;

            if (!deviceType) {
                const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
                if (isTouch && window.innerWidth < 1024) mobileDetected = true;
            }

            setIsMobile(mobileDetected);
        };

        checkDevice();
        window.addEventListener("resize", checkDevice);
        return () => window.removeEventListener("resize", checkDevice);
    }, []);

    return (
        <div
            className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-background1 to-background2 text-white p-4">
            {isMobile ? <AccessDeniedCard/> : <LoginCard/>}
        </div>
    );
};

export default Login;