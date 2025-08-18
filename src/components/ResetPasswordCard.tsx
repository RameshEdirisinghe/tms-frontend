import {useState, useEffect} from "react";
import {Eye, EyeOff} from "lucide-react";
import {useNavigate, useLocation} from "react-router-dom";
import logo from "../assets/logo.svg";
import {authService} from "../services/authService";

export const ResetPasswordCard = () => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;
    const otp = location.state?.otp;

    useEffect(() => {
        if (!email || !otp) {
            setError("Missing verification details. Please restart the forgot password flow.");
        }
    }, [email, otp]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!email || !otp) return;
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const res = await authService.resetPassword(email, otp, password);
            console.log("Reset password result:", res);

            if (res.message === "Password reset successfully") {
                navigate("/auth/login");
            } else {
                setError(res.message || "Failed to reset password. Please try again.");
            }
        } catch (err: any) {
            console.error("Reset password error:", err);
            setError(err.response?.data?.message || "Failed to reset password. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn">

            {/* Logo & Header */}
            <div className="flex flex-col items-center">
                <img src={logo} alt="Residue TMS Logo" className="w-20 h-20 mb-2"/>
                <h1 className="text-3xl font-bold tracking-wide text-white">Reset Password</h1>
                <p className="text-gray2 text-sm text-center mt-2">
                    Enter a new password to secure your account.
                </p>
            </div>

            <div className="w-full border-b border-stroke opacity-40"></div>

            {/* Form */}
            <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* New Password */}
                <div>
                    <label className="block text-gray1 mb-1 text-sm font-medium">New Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter new password"
                            className="w-full px-4 py-3 pr-12 rounded-lg bg-background3 text-white border border-stroke placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray2 hover:text-white"
                        >
                            {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
                        </button>
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-gray1 mb-1 text-sm font-medium">Confirm Password</label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            className="w-full px-4 py-3 pr-12 rounded-lg bg-background3 text-white border border-stroke placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray2 hover:text-white"
                        >
                            {showConfirmPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
                        </button>
                    </div>
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                    {loading ? "Resetting..." : "Reset Password"}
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
