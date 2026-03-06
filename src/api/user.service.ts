import {apiFetch} from './client';

export interface UserResponse {
    authId: string;
    firstName: string;
    lastName: string;
    email: string;
    status: 'Active' | 'Inactive' | 'Blocked' | 'Pending verification' | 'Suspended' | 'Closed' | 'Locked';    createdAt: string;
    updatedAt: string;
}

export const userService = {
    getByAuthId: (authId: string): Promise<UserResponse> =>
        apiFetch(`/api/v1/users/${authId}`, {
            // next: {revalidate: 60}
        }),

    createUser: (data: Partial<UserResponse>): Promise<UserResponse> =>
        apiFetch('/api/v1/users', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
};