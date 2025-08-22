import { useEffect, useState, useCallback } from "react";
import { getDocsByReceiver, downloadDoc, type Doc } from "../../services/docsService";
import DocumentCard from "../../components/DocumentCard";

const Documents = () => {
    const [docs, setDocs] = useState<Doc[]>([]);
    const receiverId = localStorage.getItem("userId");

    const fetchDocs = useCallback(async () => {
        try {
            const data = await getDocsByReceiver(receiverId);
            // Add "uploadedByMe" flag for documents where isDownloadable=false
            const updatedData = data.map((doc: Doc) => ({
                ...doc,
                uploadedByMe: !doc.isDownloadable && doc.uploadedBy._id === receiverId,
            }));
            setDocs(updatedData);
        } catch (err) {
            console.error("Failed to fetch documents", err);
        }
    }, [receiverId]);

    useEffect(() => {
        fetchDocs();
    }, [fetchDocs]);

    const handleDownload = async (id: string) => {
        try {
            await downloadDoc(id);
        } catch (err) {
            console.error("Download failed", err);
        }
    };

    const handleUploadComplete = () => {
        // Refresh the docs list after uploading
        fetchDocs();
    };

    return (
        <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
            {/* Header */}
            <div className="w-full h-auto flex flex-col justify-center items-start">
                <p className="text-white text-[18px] font-semibold">Documents</p>
                <p className="text-gray2 text-[14px] font-normal">View your all documents here</p>
            </div>

            {/* Content */}
            <div className="w-full h-auto flex flex-col justify-start items-center gap-4">
                {docs.map((doc) => (
                    <DocumentCard
                        key={doc._id}
                        type={doc.isDownloadable ? "download" : "upload"}
                        doc={doc}
                        onDownload={handleDownload}
                        onUpload={handleUploadComplete} // pass the callback
                    />
                ))}
            </div>
        </div>
    );
};

export default Documents;
