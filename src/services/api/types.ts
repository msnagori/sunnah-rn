export interface ApiResponse<T = any> {
    status: boolean;
    data: T;
    message?: string;
    errors?: any;
    code?:number
}

export interface ApiError {
    message: string;
    code?: string;
    status?: number;
    data?: any;
}
