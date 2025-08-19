import api from '../api/axios';

export interface KanbanItem {
    teamId: {
        _id: string;
        name: string;
    }
    title: string;
    description?: string;
    assignedTo?: string[];
    assignedBy?: string;
    supervisorId?: string;
    status?: string;
    tags?: string[];
    priority?: string;
    startDate?: string;
    dueDate?: string;
    createdBy?: string;
}

export const addKanbanItem = async (item: KanbanItem) => {
    const response = await api.post('/kanban-items', item);
    return response.data;
};

export const getKanbanItemsByTeam = async (teamId: string) => {
    const response = await api.get(`/kanban-items/team/${teamId}`);
    return response.data;
};

export const getKanbanItemById = async (id: string) => {
    const response = await api.get(`/kanban-items/${id}`);
    return response.data;
};

export const assignMembers = async (id: string, assignedTo: string[]) => {
    const response = await api.patch(`/kanban-items/${id}/assign`, {assignedTo});
    return response.data;
};

export const changeStatus = async (id: string, status: string, changerId: string) => {
    const response = await api.patch(`/kanban-items/${id}/status`, {status, changerId});
    return response.data;
};

export const updateKanbanItem = async (id: string, data: Partial<KanbanItem>) => {
    const response = await api.patch(`/kanban-items/${id}`, data);
    return response.data;
};

export const deleteKanbanItem = async (id: string) => {
    const response = await api.delete(`/kanban-items/${id}`);
    return response.data;
};