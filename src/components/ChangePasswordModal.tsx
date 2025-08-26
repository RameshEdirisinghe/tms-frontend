import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Spinner, Alert } from "@heroui/react";
import { authService } from "../services/authService";

interface ChangePasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
                                                                     isOpen,
                                                                     onClose,
                                                                 }) => {
    const [existingPassword, setExistingPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setExistingPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setErrorMessage(null);
            setSuccessMessage(null);
            setIsSaving(false);
        }
    }, [isOpen]);

    useEffect(() => {
        if (errorMessage) {
            const timer = setTimeout(() => setErrorMessage(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [errorMessage]);

    if (!isOpen) return null;

    const handleSave = async () => {
        if (!existingPassword || !newPassword || !confirmPassword) {
            setErrorMessage("All fields are required.");
            return;
        }
        if (newPassword !== confirmPassword) {
            setErrorMessage("New passwords do not match.");
            return;
        }

        setErrorMessage(null);
        setSuccessMessage(null);
        setIsSaving(true);

        try {
            const email = localStorage.getItem("email");
            if (!email) throw new Error("User email not found.");

            const res = await authService.updatePassword(
                email,
                existingPassword,
                newPassword
            );

            setSuccessMessage(res.message);
            setExistingPassword("");
            setNewPassword("");
            setConfirmPassword("");

            setTimeout(() => onClose(), 2000);

        } catch (error: any) {
            setErrorMessage(
                error?.response?.data?.message || error.message || "Failed to update password."
            );
        } finally {
            setIsSaving(false);
        }
    };

    const inputClasses =
        "w-full px-4 py-3 pr-12 rounded-lg bg-background3 text-white border border-stroke placeholder-gray2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary transition-all duration-200";

    const passwordFields = [
        { label: "Existing", value: existingPassword, setter: setExistingPassword },
        { label: "New", value: newPassword, setter: setNewPassword },
        { label: "Confirm New", value: confirmPassword, setter: setConfirmPassword },
    ];

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div className="bg-background2 border border-gray3 p-6 rounded-2xl shadow-xl w-96 flex flex-col items-center">
                <h2 className="text-xl font-semibold mb-2 text-white text-center">
                    Change Password
                </h2>
                <p className="text-sm text-gray2 text-center mb-4">
                    Enter your existing password and a new password
                </p>

                {errorMessage && <Alert color="danger" title={errorMessage} className="mb-3" />}
                {successMessage && <Alert color="success" title={successMessage} className="mb-3" />}

                <div className="flex flex-col gap-4 w-full mb-4">
                    {passwordFields.map((field, idx) => (
                        <div key={idx}>
                            <label className="block text-gray1 mb-1 text-sm font-medium">
                                {field.label} Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={field.value}
                                    onChange={(e) => field.setter(e.target.value)}
                                    placeholder={`Enter ${field.label.toLowerCase()} password`}
                                    className={inputClasses}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-3 flex items-center text-gray2 hover:text-white"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {isSaving && (
                    <div className="flex justify-center mb-4">
                        <Spinner className="text-primary" size="lg" />
                    </div>
                )}

                <div className="flex justify-end w-full gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-gray3 text-white rounded-xl hover:bg-gray2 transition"
                        disabled={isSaving}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-5 py-2 bg-primary text-white rounded-xl hover:bg-primaryShade disabled:opacity-50 transition"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChangePasswordModal;
