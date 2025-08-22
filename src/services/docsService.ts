import api from '../api/axios';

export interface Doc {
    _id?: string;
    title: string;
    date?: string; // ISO date string
    isDownloadable?: boolean;
    status: 'Active' | 'Inactive' | 'Archived';
    uploadedBy: {
        _id: string;
        name?: string;
    };
    sendTo?: {
        _id: string;
        name?: string;
    };
    documentPath: string;
    createdAt?: string;
    updatedAt?: string;
}

export const createDoc = async (doc: Omit<Doc, '_id'>) => {
    const response = await api.post('/docs', doc);
    return response.data;
};

export const getAllDocs = async () => {
    const response = await api.get('/docs');
    return response.data;
};

export const getDocById = async (id: string) => {
    const response = await api.get(`/docs/${id}`);
    return response.data;
};

export const getDocsByReceiver = async (receiverId: string | null) => {
    const response = await api.get(`/docs/receive/${receiverId}`);
    return response.data;
};

export const updateDoc = async (id: string, data: Partial<Doc>) => {
    const response = await api.patch(`/docs/${id}`, data);
    return response.data;
};

export const deleteDoc = async (id: string) => {
    const response = await api.delete(`/docs/${id}`);
    return response.data;
};

export const downloadDoc = async (id: string) => {
    const response = await api.get(`/docs/${id}/download`, {
        responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `document-${id}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();

    return true;
};

export const updateDocumentPath = async (id: string, documentPath: string) => {
    const response = await api.patch(`/docs/${id}/document-path`, { documentPath });
    return response.data;
};
