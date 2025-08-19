import api from '../api/axios'; 

interface User {
  _id: string;
  userId: string;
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