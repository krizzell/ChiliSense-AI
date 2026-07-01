export type UserRole = 'admin' | 'petani';

export interface User {
    id: number;
    name: string;
    email: string;
    role?: UserRole;
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};
