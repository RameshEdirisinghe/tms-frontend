import api from '../api/axios';

export interface ActivityLog {
    userId: string;
    projectId?: string;
    date?: string;
    tasks: string[];
}

export const createActivityLog = async (log: ActivityLog) => {
    const response = await api.post('/activity-logs', log);
    return response.data;
};

export const getActivityLogsByUser = async (userId: string) => {
    const response = await api.get(`/activity-logs/user/${userId}`);
    return response.data;
};

export const updateActivityLog = async (id: string, data: Partial<ActivityLog>) => {
    const response = await api.patch(`/activity-logs/${id}`, data);
    return response.data;
};