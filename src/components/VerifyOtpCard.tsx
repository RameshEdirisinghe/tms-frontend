import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InputOtp } from "@heroui/react";
import logo from "../assets/logo.svg";

export const VerifyOtpCard = () => {
    const [otp, setOtp] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        navigate("/auth/reset-password");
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
                        onChange={(e: React.FormEvent<HTMLDivElement>) => {
                            const target = e.currentTarget as HTMLDivElement & { value: string };
                            setOtp(target.value);
                        }}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-primary hover:bg-primaryShade text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                >
                    Verify OTP
                </button>
            </form>

            <button
                type="button"
                onClick={() => navigate("/auth/verify-otp")}
                className="mt-4 text-sm text-primary hover:underline"
            >
                Back to Login
            </button>
        </div>
    );
};
