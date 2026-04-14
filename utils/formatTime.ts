//Converts unix time stamp to date object
export function timestampToDate(timestamp: number): Date {
    return new Date(timestamp);
}

//Displays the unix time stamp in a friendly way
export function formatDateTime(timestamp: number): string {
    return new Date(timestamp).toLocaleString();
}

// Converts stored interval e.g. "1d 2h 30m" into a dictionary seperated
// "1d 2h 30m" to { days: "1", hours: "2", mins: "30"}
export function parseInterval(interval: string): { days: string; hours: string; mins: string } {
    const days = interval.match(/(\d+)d/)?.[1] || '0';
    const hours = interval.match(/(\d+)h/)?.[1] || '0';
    const mins = interval.match(/(\d+)m/)?.[1] || '0';
    return { days, hours, mins };
}

// Reverses parseInterval back to e.g. "1d 2h 30m"
export function buildInterval(days: string, hours: string, mins: string): string {
    return `${days || 0}d ${hours || 0}h ${mins || 0}m`;
}