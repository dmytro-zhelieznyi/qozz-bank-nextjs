import {apiFetch} from "@/api/fetch";

export interface UserResponse {
    authId: string;
    firstName: string;
    lastName: string;
    email: string;
    status: 'Active' | 'Inactive' | 'Blocked' | 'Pending verification' | 'Suspended' | 'Closed' | 'Locked';
    createdAt: string;
    updatedAt: string;
}

export const userService = {
    getByAuthId: async (authId: string): Promise<UserResponse> => {
        return apiFetch<UserResponse>(`/api/v1/users/${authId}`, {
            cache: 'no-store',
            // next: {
            //     revalidate: 60,
            //     tags: [`user-${authId}`]
            // }
        });
    },

    createUser: async (data: Partial<UserResponse>): Promise<UserResponse> => {
        return apiFetch<UserResponse>('/api/v1/users', {
            cache: 'no-store',
            method: 'POST',
            body: JSON.stringify(data),
        });
    }
};