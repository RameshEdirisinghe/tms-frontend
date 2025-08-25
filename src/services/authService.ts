import api from "../api/axios";

export interface Login {
    email: string;
    password: string;
}

export interface User {
    userId: string;
    email: string;
    fullName?: string;
    university?: string;
    jobRole?: string;
    position?: string;
    teamId?: string | null;
    isTeamLeader?: boolean;
    isDeleted?: boolean;
    profilePic?: string | null;
    contactNumber?: string;
    role?: string;
}

export interface LoginResponse {
    user: User;
}

export const authService = {
    login: async (data: Login): Promise<LoginResponse> => {
        const res = await api.post<LoginResponse>("/auth/login", data, {withCredentials: true});
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("role", res.data.user.role || "User");
        localStorage.setItem("email", res.data.user.email);
        localStorage.setItem("teamid", JSON.stringify(res.data.user.teamId));

        return res.data;
    },

    forgotPassword: async (email: string): Promise<{ message: string }> => {
        const res = await api.post("/auth/forgot-password", {email});
        return res.data;
    },

    verifyResetCode: async (email: string, code: string): Promise<{ message: string }> => {
        const res = await api.post("/auth/verify-reset-code", {email, code});
        return res.data;
    },

    resetPassword: async (email: string, code: string, newPassword: string): Promise<{ message: string }> => {
        const res = await api.post("/auth/reset-password", {email, code, newPassword});
        return res.data;
    },

    logout: async (): Promise<{ message: string }> => {
        const res = await api.post("/auth/logout", null, {withCredentials: true});
        return res.data;
    },

    updatePassword: async (
        email: string,
        existingPassword: string,
        newPassword: string
    ): Promise<{ message: string }> => {
        const res = await api.post("/auth/update-password", {
            email,
            existingPassword,
            newPassword,
        });
        return res.data;
    },
};
