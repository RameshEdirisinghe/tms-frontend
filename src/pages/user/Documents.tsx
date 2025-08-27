import { useEffect, useState, useCallback } from "react";
import { getDocsByReceiver, downloadDoc, type Doc } from "../../services/docsService";
import DocumentCard from "../../components/DocumentCard";
import { Spinner } from "@heroui/react";

const Documents = () => {
    const [docs, setDocs] = useState<Doc[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const receiverId = localStorage.getItem("userId");

    const fetchDocs = useCallback(async () => {
        setLoading(true);
        try {
            const data = await getDocsByReceiver(receiverId);
            const updatedData = data.map((doc: Doc) => ({
                ...doc,
                uploadedByMe: !doc.isDownloadable && doc.uploadedBy._id === receiverId,
            }));
            setDocs(updatedData);
        } catch (err) {
            console.error("Failed to fetch documents", err);
        } finally {
            setLoading(false);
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
        fetchDocs();
    };

    return (
        <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
            {/* Header */}
            <div className="w-full h-auto flex flex-col justify-center items-start">
                <p className="text-white text-[18px] font-semibold">Documents</p>
                <p className="text-gray2 text-[14px] font-normal">View all your documents here</p>
            </div>

            {/* Content */}
            <div className="w-full flex flex-col justify-start items-center gap-4">
                {loading ? (
                    <div className="w-full h-[650px] flex justify-center items-center">
                        <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
                    </div>
                ) : docs.length > 0 ? (
                    docs.map((doc) => (
                        <DocumentCard
                            key={doc._id}
                            type={doc.isDownloadable ? "download" : "upload"}
                            doc={doc}
                            onDownload={handleDownload}
                            onUpload={handleUploadComplete}
                        />
                    ))
                ) : (
                    <div className="w-full h-40 flex justify-center items-center text-gray2 text-sm border border-dashed border-stroke rounded-xl">
                        No documents found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Documents;
