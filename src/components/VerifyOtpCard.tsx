import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { InputOtp, Alert } from "@heroui/react";
import logo from "../assets/logo.svg";
import { authService } from "../services/authService";

export const VerifyOtpCard = () => {
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    useEffect(() => {
        if (!email) {
            setError("Missing email. Please go back and enter your email again.");
        }
    }, [email]);

    const validateOtp = (): boolean => {
        setError(null);
        const trimmedOtp = otp.trim();

        if (trimmedOtp.length === 0) {
            setError("OTP is required.");
            return false;
        }
        if (trimmedOtp.length !== 6 || !/^\d{6}$/.test(trimmedOtp)) {
            setError("Please enter a valid 6-digit numeric OTP.");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !validateOtp()) return;

        setLoading(true);
        try {
            const res = await authService.verifyResetCode(email, otp.trim());

            if (res.message === "Code verified successfully") {
                navigate("/auth/reset-password", { state: { email, otp: otp.trim() } });
            } else {
                setError("Invalid OTP. Please try again.");
            }
        } catch (err: any) {
            console.error("Verify OTP error:", err);
            setError(err.response?.data?.message || "Verification failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn">
            {/* Logo & Header */}
            <div className="flex flex-col items-center">
                <img src={logo} alt="Residue TMS Logo" className="w-20 h-20 mb-2" />
                <h1 className="text-3xl font-bold tracking-wide text-white">Verify OTP</h1>
                <p className="text-gray2 text-sm text-center mt-2">
                    Enter the 6-digit OTP sent to your email to reset your password.
                </p>
            </div>

            <div className="w-full border-b border-stroke opacity-40"></div>

            <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit}>
                <div className="flex justify-center">
                    <InputOtp
                        length={6}
                        variant="bordered"
                        value={otp}
                        onValueChange={(value: string) => setOtp(value)}
                        className={error ? "border-red-500" : ""}
                    />
                </div>

                {error && <Alert color="danger" title={error} />}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                    {loading ? "Verifying..." : "Verify OTP"}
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
