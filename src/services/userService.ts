import api from '../api/axios'; 

interface User {
  id(id: any): unknown;
  _id?: string;
  userId?: string;
  email: string;
  fullName?: string;
  university?: string;
  jobRole?: string;
  position?: string;
  teamId?: {
    _id: string;
    name: string;
  }
  isTeamLeader?: boolean;
  isDeleted?: boolean;
  profilePic?: string;
  contactNumber?: string;
  userRole: string;
  resetPasswordCode?: string | null;
  resetPasswordCodeExpires?: string | null;
}

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get('/users/me');
  return response.data;
};

export const updateCurrentUser = async (data: Partial<User>) => {
  console.log(data)
  const response = await api.patch('/users/me', data);
  return response.data;
};

export const createUser = async (user: User) => {
  const response = await api.post('/users', user);
  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

export const getUserById = async (userId: string | null) => {
  const response = await api.get(`/users/${userId}`);
  return response.data;
};

export const updateUser = async (userId: string, data: Partial<User>) => {
  console.log(userId)
  console.log(data)
  const response = await api.patch(`/users/${userId}`, data);
  return response.data;
};

export const deleteUser = async (userId: string) => {
    console.log(userId)
  const response = await api.delete(`/users/${userId}`);
  return response.data;
};

export const reactivateUser = async (userId: string) => {
  const response = await api.patch(`/users/${userId}/reactivate`);
  return response.data;
};