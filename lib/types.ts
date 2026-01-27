export interface AppError extends Error {
    message: string;
    statusCode?: number;
}

export interface Slot {
    startTime: string;
    endTime: string;
    formatted: string;
    day: string;
}
