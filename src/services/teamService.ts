import api from '../api/axios';

export interface TeamMember {
  _id: string;
  userId: string;
  email: string;
  fullName: string;
}

export interface Team {
    _id?: string;
    name: string;
    supervisorId?: string;
    members?: TeamMember[];
}

// export const addTeam = async (project: {
//     title: string;
//     description?: string;
// }): Promise<Team> => {
//     const response = await api.post('/teams', project);
//     return response.data;
// };

export const getTeams = async (): Promise<Team[]> => {
    const response = await api.get('/teams');
    // console.log(response.data)
    // console.log(typeof response.data)
    return response.data;
};

// export const getTeamById = async (id: string): Promise<Team> => {
//     const response = await api.get(`/teams/${id}`);
//     return response.data;
// };

// export const getTeamsByTeamId = async (teamId: string): Promise<Team[]> => {
//     const response = await api.get(`/teams/team/${teamId}`);
//     return response.data;
// };

// export const updateTeam = async (
//     id: string,
//     projectData: Partial<Team>
// ): Promise<Team> => {
//     const response = await api.patch(`/teams/${id}`, projectData);
//     return response.data;
// };

// export const deleteTeam = async (id: string): Promise<{ message: string }> => {
//     const response = await api.delete(`/teams/${id}`);
//     return response.data;
// };
