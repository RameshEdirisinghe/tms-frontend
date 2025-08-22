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

export interface TeamName {
    name: string;
}

export const createTeam = async ( team: Team ): Promise<Team> => {
    const response = await api.post('/teams', team);
    return response.data;
};

export const getTeams = async (): Promise<Team[]> => {
    const response = await api.get('/teams');
    return response.data;
};

export const updateTeam = async ( id: string, teamData: Partial<Team> ): Promise<Team> => {
    const response = await api.patch(`/teams/${id}/update-supervisor-members`, teamData);
    return response.data;
};

export const updateTeamName = async ( id: string, name: TeamName ): Promise<Team> => {
    const response = await api.patch(`/teams/${id}/name`, name);
    return response.data;
};

export const deleteTeam = async (id: string): Promise<Team> => {
    console.log(id)
    const response = await api.delete(`/teams/${id}`);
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


