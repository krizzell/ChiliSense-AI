export function formatCurrency(value: string | number): string {
    const amount = typeof value === 'string' ? parseFloat(value) : value;

    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(value: string): string {
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(value));
}

export function locationLabel(location?: { province: string; city: string } | null): string {
    if (!location) {
        return '-';
    }

    return `${location.city}, ${location.province}`;
}
