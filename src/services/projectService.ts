import api from '../api/axios';

export interface Project {
  _id: string;
  title: string;
  description?: string;
  teams?: Array<{
    _id: string;
    name: string;
    supervisorId?: { _id: string; fullName: string };
  }>;
  users?: Array<{
      profilePic: string | undefined; _id: string; userId: string; email: string; fullName: string
  }>;
  assignedAt?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  completedAt?: string;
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

export const getProjectsByUserId = async (userId: string): Promise<Project[]> => {
    const response = await api.get(`/projects/user/${userId}`);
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

export const addUsersToProject = async (
    projectId: string,
    userIds: string[]
): Promise<Project> => {
    const response = await api.patch(`/projects/${projectId}/users`, {
        userIds,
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

export const removeUserFromProject = async (
    projectId: string,
    userId: string
): Promise<Project> => {
    const response = await api.patch(`/projects/${projectId}/remove-user`, {
        userId,
    });
    return response.data;
};

export const deleteProject = async (id: string): Promise<Project> => {
    const response = await api.delete(`/projects/${id}`);
    console.log(response)
    return response.data;
};

export const completeProject = async (id: string): Promise<Project> => {
    const response = await api.patch(`/projects/${id}/complete`);
    return response.data;
};