import { useState, useRef } from "react";
import { Upload, FileText, ExternalLink } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Spinner, Button } from "@heroui/react";
import storage from "../firebase/storage";
import { type Doc, updateDocumentPath } from "../services/docsService";

interface DocumentUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (url: string) => void;
    doc: Doc | null;
}

const DocumentUploadModal: React.FC<DocumentUploadModalProps> = ({ isOpen, onClose, onSave, doc }) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!isOpen || !doc) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            const validTypes = [
                "application/pdf",
                "application/msword",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ];
            if (!validTypes.includes(file.type)) {
                setErrorMessage("Only PDF, DOC, and DOCX files are allowed.");
                setSelectedFile(null);
                setFileName(null);
                return;
            }
            setErrorMessage(null);
            setSelectedFile(file);
            setFileName(file.name);
        } else {
            setSelectedFile(null);
            setFileName(null);
        }
    };

    const handleSave = async () => {
        if (!selectedFile) return;
        setIsUploading(true);
        try {
            const storageRef = ref(storage, `residue_tms/documents/${selectedFile.name}`);
            const snapshot = await uploadBytes(storageRef, selectedFile);
            const downloadUrl = await getDownloadURL(snapshot.ref);
            await updateDocumentPath(doc._id!, downloadUrl);
            onSave(downloadUrl);
            setSelectedFile(null);
            setFileName(null);
        } catch (error) {
            console.error("Error uploading document:", error);
        } finally {
            setIsUploading(false);
        }
    };

    const triggerFileInput = () => fileInputRef.current?.click();
    const openUploadedDocument = () => doc.documentPath && window.open(doc.documentPath, "_blank");

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div className="bg-background2 border border-gray3 p-6 rounded-2xl shadow-xl w-96 flex flex-col items-center">
                <h2 className="text-2xl font-semibold mb-2 text-white text-center">Upload Document</h2>
                <p className="text-sm text-gray2 text-center mb-4">
                    Upload a file related to <span className="text-primary font-medium">{doc.title}</span>
                </p>

                {doc.documentPath && (
                    <div className="relative w-full h-20 rounded-xl overflow-hidden border border-gray3 bg-background3 flex items-center justify-center mb-3 px-4">
                        <div className="text-gray2 flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            Uploaded Document
                        </div>
                        <Button
                            isIconOnly
                            aria-label="Open Document"
                            onClick={openUploadedDocument}
                            className="absolute right-3 bg-background2 hover:bg-background1"
                        >
                            <ExternalLink size={16} className="text-primary" />
                        </Button>
                    </div>
                )}

                <div className="relative w-full h-20 rounded-xl overflow-hidden border border-gray3 bg-background3 flex items-center justify-center mb-3 px-4">
                    {fileName ? (
                        <p className="text-white truncate">{fileName}</p>
                    ) : (
                        <div className="text-gray2 flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            No file selected
                        </div>
                    )}
                    <button
                        onClick={triggerFileInput}
                        className="absolute flex items-center justify-center rounded-lg bg-black/50 hover:bg-black/70 text-white transition-all px-3 py-2 right-3"
                    >
                        <Upload className="w-5 h-5" />
                    </button>
                </div>

                {errorMessage && <p className="text-red-500 text-sm mb-3">{errorMessage}</p>}
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
                <p className="text-xs text-gray2 text-center mb-4">Allowed formats: PDF, DOC, DOCX</p>

                {isUploading && (
                    <div className="flex justify-center mb-4">
                        <Spinner className="text-primary" size="lg" />
                    </div>
                )}

                <div className="flex justify-end w-full gap-3">
                    <button onClick={onClose} className="px-5 py-2 bg-gray3 text-white rounded-xl hover:bg-gray2 transition">
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!selectedFile || isUploading || !!errorMessage}
                        className="px-5 py-2 bg-primary text-white rounded-xl hover:bg-primaryShade disabled:opacity-50 transition"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DocumentUploadModal;
