import api from '../api/axios'; 

interface User {
  _id: string;
  userId: string;
  email: string;
  fullName?: string;
  university?: string;
  jobRole?: string;
  position?: string;
  teamId?: string;
  isTeamLeader?: boolean;
  isDeleted?: boolean;
  profilePic?: string;
  contactNumber?: string;
  userRole: string;
  resetPasswordCode?: string | null;
  resetPasswordCodeExpires?: string | null;
}

interface CreateUser {
  fullName: string;
  email: string;
  contactNumber: string;
  university: string;
  jobRole: string;
  position: string;
  userRole: string;
}

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get('/users/me');
  return response.data;
};

export const createUser = async (data: CreateUser): Promise<User> => {
  console.log(data)
  const response = await api.post('/users', data);
  console.log(response.data)
  return response.data;
};