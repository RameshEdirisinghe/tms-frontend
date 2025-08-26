import {useState} from "react";
import {Eye, EyeOff} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {Alert} from "@heroui/react";
import logo from "../assets/logo.svg";
import {authService} from "../services/authService";

export const LoginCard = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [generalError, setGeneralError] = useState<string | null>(null);
    const [emailError, setEmailError] = useState<string | null>(null);
    const [passwordError, setPasswordError] = useState<string | null>(null);

    const navigate = useNavigate();

    const validateInputs = (): boolean => {
        let valid = true;
        setEmailError(null);
        setPasswordError(null);
        setGeneralError(null);

        if (!email) {
            setEmailError("Email is required.");
            valid = false;
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            setEmailError("Enter a valid email address.");
            valid = false;
        }

        if (!password) {
            setPasswordError("Password is required.");
            valid = false;
        } else if (password.length < 6) {
            setPasswordError("Password must be at least 6 characters.");
            valid = false;
        }

        return valid;
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateInputs()) return;

        setLoading(true);

        try {
            const res = await authService.login({email, password});

            if (res.user.role === "SuperAdmin" || res.user.role === "Moderator") {
                navigate("/admin");
            } else {
                navigate("/user");
            }
        } catch (err: any) {
            console.error("Login error:", err.response?.data?.message || err.message);
            setGeneralError(err.response?.data?.message || "Login failed. Check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn">
            <div className="flex flex-col items-center">
                <img src={logo} alt="Residue TMS Logo" className="w-20 h-20 mb-2"/>
                <h1 className="text-3xl font-bold tracking-wide">Residue TMS Login</h1>
                <p className="text-gray2 text-sm text-center mt-2">
                    Enter your email and password to access your account.
                </p>
            </div>

            {generalError && <Alert color="danger" title={generalError}/>}

            <form className="w-full flex flex-col gap-5" onSubmit={handleLogin}>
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

                <div>
                    <label htmlFor="password" className="block text-gray1 mb-1 text-sm font-medium">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className={`w-full px-4 py-3 pr-12 rounded-lg bg-background3 text-white border ${
                                passwordError ? "border-red-500" : "border-stroke"
                            } placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray2 hover:text-white"
                        >
                            {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
                        </button>
                    </div>
                    {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}

                    <div className="mt-2 text-right">
                        <button
                            type="button"
                            onClick={() => {
                                navigate("/auth/forgot-password", {state: {prefillEmail: email}});
                            }}
                            className="text-sm text-primary hover:underline"
                        >
                            Forgot Password?
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
};
