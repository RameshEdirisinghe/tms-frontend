import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { firebaseApp } from "./config";

const storage = getStorage(firebaseApp);

export const uploadFile = async (file: File, folder: "images" | "documents") => {
    try {
        const folderName = folder === "images" ? "profile_images" : "documents";
        const fileRef = ref(storage, `${folderName}/${file.name}`);
        const snapshot = await uploadBytes(fileRef, file);
        const url = await getDownloadURL(snapshot.ref);
        return url;
    } catch (err) {
        console.error("Upload failed:", err);
        return null;
    }
};

export default storage;
