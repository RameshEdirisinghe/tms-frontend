import logo from "../assets/logo.svg";
import {AlertCircle} from "lucide-react";

export const AccessDeniedCard = () => {
    return (
        <div
            className="w-full max-w-md bg-background2 rounded-[16px] border border-stroke shadow-lg p-8 flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
                <img src={logo} alt="Residue TMS Logo" className="w-14 h-14"/>
                <h1 className="text-3xl font-bold tracking-wide">Residue TMS</h1>
            </div>

            <div className="w-full border-b border-stroke opacity-40"></div>

            <div className="flex flex-col items-center gap-4 mt-4 mb-3 text-center">
                <AlertCircle size={48} className="text-red-500"/>
                <h2 className="text-2xl font-bold">Access Restricted</h2>
                <p className="text-gray2 mt-2">This system can only be accessed from a desktop or laptop device.</p>
            </div>
        </div>
    );
};
