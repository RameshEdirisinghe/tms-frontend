import {useState, useEffect} from "react";
import {useNavigate, useLocation} from "react-router-dom";
import logo from "../../assets/logo.svg";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.state?.prefillEmail) {
            setEmail(location.state.prefillEmail);
        }
    }, [location.state]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const users = [
            {email: "test@example.com", password: "12345"},
            {email: "user@example.com", password: "password"},
        ];

        const user = users.find(u => u.email === email);
        if (user) {
            navigate("/auth/login", {state: {email: user.email, password: user.password}});
        } else {
            alert("Email not found");
        }
    };

    return (
        <div
            className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn">
            <div className="flex items-center gap-3">
                <img src={logo} alt="Residue TMS Logo" className="w-14 h-14"/>
                <h1 className="text-3xl text-white font-bold tracking-wide">Forgot Password</h1>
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
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                >
                    Send Existing Password
                </button>
            </form>

            <p className="text-gray2 text-sm text-center leading-relaxed mt-4">
                Enter your email to receive your existing password. You will be redirected to the login page.
            </p>
        </div>
    );
};

export default ForgotPassword;
