import {apiFetch} from "@/api/fetch";
import {UserResponse} from "@/interfaces/user";

export const userService = {
    getUser: async (): Promise<UserResponse> => {
        return apiFetch<UserResponse>(`/api/v1/users/me`, {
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