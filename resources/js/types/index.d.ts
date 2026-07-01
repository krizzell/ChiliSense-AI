export type UserRole = 'admin' | 'petani';

export interface User {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    role?: UserRole;
    location_id?: number | null;
    land_area?: string | number | null;
    is_active?: boolean;
    email_verified_at?: string;
    location?: Location | null;
}

export interface ChiliType {
    id: number;
    name: string;
    growth_duration_days: number;
    description?: string | null;
}

export interface Location {
    id: number;
    province: string;
    city: string;
    latitude?: string | number | null;
    longitude?: string | number | null;
}

export interface PriceHistory {
    id: number;
    chili_type_id: number;
    location_id: number;
    price: string | number;
    recorded_at: string;
    chili_type?: ChiliType;
    location?: Location;
}

export interface WeatherData {
    id: number;
    location_id: number;
    temperature?: string | number | null;
    humidity?: string | number | null;
    rainfall?: string | number | null;
    wind_speed?: string | number | null;
    recorded_at: string;
    location?: Location;
}

export interface Article {
    id: number;
    user_id?: number | null;
    title: string;
    slug: string;
    category: string;
    content: string;
    thumbnail?: string | null;
    status: 'draft' | 'published';
    author?: Pick<User, 'id' | 'name'>;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLink[];
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
    };
};
