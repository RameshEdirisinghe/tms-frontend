import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.svg";
import { authService } from "../services/authService";
import { Alert } from "@heroui/react";

export const ForgotPasswordCard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [generalError, setGeneralError] = useState<string | null>(null);
    const [emailError, setEmailError] = useState<string | null>(null);

    useEffect(() => {
        if (location.state?.prefillEmail) {
            setEmail(location.state.prefillEmail);
        }
    }, [location.state]);

    const validateEmail = (): boolean => {
        setEmailError(null);
        setGeneralError(null);

        if (!email) {
            setEmailError("Email is required.");
            return false;
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            setEmailError("Enter a valid email address.");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateEmail()) return;

        setLoading(true);

        try {
            await authService.forgotPassword(email);
            navigate("/auth/verify-otp", { state: { email } });
        } catch (err: any) {
            setGeneralError(err.response?.data?.message || "Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn">
            <div className="flex flex-col items-center">
                <img src={logo} alt="Residue TMS Logo" className="w-20 h-20 mb-2" />
                <h1 className="text-3xl font-bold tracking-wide text-white">Forgot Password</h1>
                <p className="text-gray2 text-sm text-center mt-2">
                    Enter your email address and we’ll send you an OTP to reset your password.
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
                        className={`w-full px-4 py-3 rounded-lg bg-background3 text-white border ${
                            emailError ? "border-red-500" : "border-stroke"
                        } placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200`}
                    />
                    {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
                </div>

                {generalError && <Alert color="danger" title={generalError} />}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                    {loading ? "Sending..." : "Send Reset OTP"}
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
