import { useState } from "react";
import { Chip, Button } from "@heroui/react";
import { Download, Upload } from "lucide-react";
import type { Doc } from "../services/docsService";
import DocumentUploadModal from "./DocumentUploadModal";

interface DocumentCardProps {
    type: "download" | "upload";
    doc: Doc;
    onDownload?: (id: string) => void;
    onUpload?: (id: string, url: string) => void;
}

const DocumentCard = ({ type, doc, onDownload, onUpload }: DocumentCardProps) => {
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

    const handleUploadClick = () => setIsUploadModalOpen(true);

    const handleSaveUpload = (url: string) => {
        onUpload?.(doc._id!, url);
        setIsUploadModalOpen(false);
    };

    const handleDownload = () => {
        if (doc.isDownloadable && doc.documentPath) {
            const link = document.createElement("a");
            link.href = doc.documentPath;
            link.target = "_blank";
            link.download = doc.title || "document";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            doc._id && onDownload?.(doc._id);
        }
    };

    return (
        <>
            <div className="w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4">
                <div className="w-full flex justify-between items-center border-b-1 border-stroke pb-4">
                    <div className="flex flex-col gap-1">
                        <p className="text-white text-[16px] font-normal">{doc.title}</p>
                        <p className="text-gray2 text-[14px] font-normal">
                            {doc.date
                                ? new Date(doc.date).toLocaleDateString("en-US", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                })
                                : "No date"}
                        </p>
                    </div>

                    <div className="flex flex-row items-center gap-3">
                        {/* Upload / Download Chip */}
                        {type === "download" ? (
                            <>
                                <Chip color="default" variant="flat" className="dark bg-background2 rounded-[8px] font-semibold">
                                    Download File
                                </Chip>
                                <Button
                                    isIconOnly
                                    aria-label="Download"
                                    className="dark bg-background2 hover:bg-background1"
                                    onClick={handleDownload}
                                >
                                    <Download size={16} className="text-green-500" />
                                </Button>
                            </>
                        ) : (
                            <>
                                <Chip
                                    color="default"
                                    variant="flat"
                                    className={`dark bg-background2 rounded-[8px] font-semibold ${doc.documentPath ? "text-primary" : ""}`}
                                >
                                    {doc.documentPath ? "Uploaded" : "Upload File"}
                                </Chip>
                                <Button
                                    isIconOnly
                                    aria-label="Upload"
                                    className="dark bg-background2 hover:bg-background1"
                                    onClick={handleUploadClick}
                                >
                                    <Upload size={16} className="text-yellow-500" />
                                </Button>
                            </>
                        )}

                        {/* Status Chip */}
                        <Chip
                            color="default"
                            variant="flat"
                            className={`rounded-[8px] font-semibold ${doc.status === "Active" ? "bg-primary text-white" : "bg-red-900 text-white"}`}
                        >
                            {doc.status === "Active" ? "Active" : "Disabled"}
                        </Chip>
                    </div>
                </div>

                <p className="text-gray2 text-[16px] font-normal">
                    {doc.status === "Active"
                        ? "This document is active and available."
                        : "This document is archived or inactive."}
                </p>
            </div>

            {isUploadModalOpen && (
                <DocumentUploadModal
                    isOpen={isUploadModalOpen}
                    onClose={() => setIsUploadModalOpen(false)}
                    onSave={handleSaveUpload}
                    doc={doc}
                />
            )}
        </>
    );
};

export default DocumentCard;
