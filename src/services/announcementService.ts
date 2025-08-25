import api from "../api/axios";

export interface Announcement {
    type: React.ReactNode | undefined;
    id?: string;
    title: string;
    description: string;
    teamId?: string | null;
    isDeleted?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateAnnouncementDto {
    title: string;
    description: string;
    teamId?: string | null;
}

export interface UpdateAnnouncementDto {
    title?: string;
    description?: string;
    teamId?: string | null;
}

export const announcementService = {
    create: async (data: CreateAnnouncementDto): Promise<Announcement> => {
        const res = await api.post<Announcement>("/announcements", data);
        return res.data;
    },

    findAll: async (): Promise<Announcement[]> => {
        const res = await api.get<Announcement[]>("/announcements");
        return res.data;
    },

    findAllByTeamId: async (teamId: string): Promise<Announcement[]> => {
        const res = await api.get<Announcement[]>(`/announcements/by-team/${teamId}`);
        return res.data;
    },

    update: async (id: string, data: UpdateAnnouncementDto): Promise<Announcement> => {
        const res = await api.patch<Announcement>(`/announcements/${id}`, data);
        return res.data;
    },

    softDelete: async (id: string): Promise<{ message: string }> => {
        const res = await api.delete<{ message: string }>(`/announcements/${id}`);
        return res.data;
    },
};
