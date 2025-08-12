import logo from "../../assets/logo.svg";

const Login = () => {
    return (
        <div
            className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-background1 to-background2 text-white p-4">
            <div
                className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6 animate-fadeIn"
            >
                {/* Logo + Title */}
                <div className="flex items-center gap-3">
                    <img src={logo} alt="Residue TMS Logo" className="w-14 h-14"/>
                    <h1 className="text-3xl font-bold tracking-wide">Residue TMS</h1>
                </div>

                {/* Divider */}
                <div className="w-full border-b border-stroke opacity-30"></div>

                {/* Form */}
                <form className="w-full flex flex-col gap-5">
                    <div>
                        <label htmlFor="email" className="block text-gray1 mb-1 text-sm font-medium">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-lg bg-background3 text-white border border-stroke placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-gray1 mb-1 text-sm font-medium">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-lg bg-background3 text-white border border-stroke placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        Login
                    </button>
                </form>

                {/* Description */}
                <p className="text-gray2 text-sm text-center leading-relaxed mt-4">
                    This is Residue Solutions’ main working platform. You must be a part of the Residue team to access
                    this system.
                    All working tasks should be logged here for tracking and management.
                </p>
            </div>
        </div>
    );
};

export default Login;
