import api from '../api/axios';

export interface PlatformScore {
    userId: string;
}

export const getPlatformScoresByUser = async (userId: string) => {
    const response = await api.get(`/platform-score/${userId}`);
    return response.data;
};