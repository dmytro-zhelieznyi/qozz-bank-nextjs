export enum UserStatus {
    ACTIVE = 'Active',
    INACTIVE = 'Inactive',
    BLOCKED = 'Blocked',
    PENDING_VERIFICATION = 'Pending Verification',
    SUSPENDED = 'Suspended',
    CLOSED = 'Closed',
    LOCKED = 'Locked',
}

export interface UserResponse {
    user: {
        firstName: string;
        lastName: string;
        email: string;
        status: UserStatus;
        createdAt: string;
    };
}
