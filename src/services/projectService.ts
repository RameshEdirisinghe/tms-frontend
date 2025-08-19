import api from '../api/axios';

export interface Project {
    _id: string;
    title: string;
    description?: string;
    supervisorId?: string;
    teams?: string[];
    status?: string;
}

export const addProject = async (project: {
    title: string;
    description?: string;
}): Promise<Project> => {
    const response = await api.post('/projects', project);
    return response.data;
};

export const getProjects = async (): Promise<Project[]> => {
    const response = await api.get('/projects');
    return response.data;
};

export const getProjectById = async (id: string): Promise<Project> => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
};

export const getProjectsByTeamId = async (teamId: string): Promise<Project[]> => {
    const response = await api.get(`/projects/team/${teamId}`);
    return response.data;
};

export const updateProject = async (
    id: string,
    projectData: Partial<Project>
): Promise<Project> => {
    const response = await api.patch(`/projects/${id}`, projectData);
    return response.data;
};

export const addTeamsToProject = async (
    projectId: string,
    teamIds: string[]
): Promise<Project> => {
    const response = await api.patch(`/projects/${projectId}/teams`, {
        teamIds,
    });
    return response.data;
};

export const removeTeamFromProject = async (
    projectId: string,
    teamId: string
): Promise<Project> => {
    const response = await api.patch(`/projects/${projectId}/remove-team`, {
        teamId,
    });
    return response.data;
};

export const deleteProject = async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
};
