import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.svg";

export const ForgotPasswordCard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");

    // Load passed email on mount
    useEffect(() => {
        if (location.state?.prefillEmail) {
            setEmail(location.state.prefillEmail);
            console.log("Prefilled email from LoginCard:", location.state.prefillEmail);
        }
    }, [location.state]);

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        console.log("Reset link sent to:", email);
        navigate("/auth/forgot-password-confirmation");
    };

    return (
        <div className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn">
            <div className="flex flex-col items-center">
                <img src={logo} alt="Residue TMS Logo" className="w-20 h-20 mb-2" />
                <h1 className="text-3xl font-bold tracking-wide text-white">Forgot Password</h1>
                <p className="text-gray2 text-sm text-center mt-2">
                    Enter your email address and we’ll send you a OTP to reset your password.
                </p>
            </div>

            <div className="w-full border-b border-stroke opacity-40"></div>

            <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email" className="block text-gray1 mb-1 text-sm font-medium">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 rounded-lg bg-background3 text-white border border-stroke placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                >
                    Send Reset OTP
                </button>
            </form>

            <button
                type="button"
                onClick={() => navigate("/auth/login")}
                className="mt-4 text-sm text-primary hover:underline"
            >
                Back to Login
            </button>
        </div>
    );
};
