import { useState, useRef } from "react";
import { Upload, Pencil } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Spinner } from "@heroui/react";
import storage from "../firebase/storage";
import type { ProfileCardUser } from "../layouts/UserLayout";
import { updateCurrentUser } from "../services/userService";

interface ImageUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (url: string) => void;
    user: ProfileCardUser | null;
}

const ImageUploadModal: React.FC<ImageUploadModalProps> = ({
                                                               isOpen,
                                                               onClose,
                                                               onSave,
                                                               user,
                                                           }) => {
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(user?.profilePic || null);
    const [isUploading, setIsUploading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!isOpen) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            const validTypes = ["image/jpeg", "image/png"];
            if (!validTypes.includes(file.type)) {
                setErrorMessage("Only JPEG and PNG images are allowed.");
                setSelectedImage(null);
                setPreviewUrl(user?.profilePic || null);
                return;
            }
            setErrorMessage(null);
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setSelectedImage(null);
            setPreviewUrl(user?.profilePic || null);
        }
    };

    const handleSave = async () => {
        if (!selectedImage || !user) return;
        setIsUploading(true);
        try {
            const storageRef = ref(storage, `residue_tms/profile_images/${selectedImage.name}`);
            const snapshot = await uploadBytes(storageRef, selectedImage);
            const downloadUrl = await getDownloadURL(snapshot.ref);

            await updateCurrentUser({ profilePic: downloadUrl });

            onSave(downloadUrl);
            setSelectedImage(null);
            setPreviewUrl(downloadUrl);
        } catch (error) {
            console.error("Error uploading or updating profile:", error);
        } finally {
            setIsUploading(false);
        }
    };

    const triggerFileInput = () => fileInputRef.current?.click();

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div className="bg-background2 border border-gray3 p-6 rounded-2xl shadow-xl w-96 flex flex-col items-center">
                <h2 className="text-xl font-semibold mb-1 text-white text-center">
                    Upload Profile Image
                </h2>
                <p className="text-sm text-gray2 text-center mb-4">
                    Upload an image for better identification on your working platform.
                </p>

                <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-gray3 bg-background3 flex items-center justify-center mb-2">
                    {previewUrl ? (
                        <img
                            src={previewUrl}
                            alt="Profile Preview"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="text-gray2 text-center">No Image</div>
                    )}
                    <button
                        onClick={triggerFileInput}
                        className="absolute flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 text-white transition-all w-10 h-10 bottom-2 right-2"
                    >
                        {previewUrl ? <Pencil className="w-5 h-5" /> : <Upload className="w-6 h-6" />}
                    </button>
                </div>

                {errorMessage && <p className="text-red-500 text-sm mb-2">{errorMessage}</p>}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleFileChange}
                    className="hidden"
                />
                <p className="text-xs text-gray2 text-center mb-4">
                    Allowed formats: JPEG, PNG
                </p>

                {isUploading && (
                    <div className="flex justify-center mb-4">
                        <Spinner className="text-primary" size="lg" />
                    </div>
                )}

                <div className="flex justify-end w-full gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-gray3 text-white rounded-xl hover:bg-gray2 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!selectedImage || isUploading || !!errorMessage}
                        className="px-5 py-2 bg-primary text-white rounded-xl hover:bg-primaryShade disabled:opacity-50 transition"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ImageUploadModal;
