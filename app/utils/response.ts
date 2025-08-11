import { ApiStatusCode, apiStatusCodeMessage } from "@app/enums/status-code";
import type { ApiResponse } from "@app/services/types";
import type { AxiosResponse } from "axios";
// import { signOut } from "next-auth/react";


export function formatApiResult<T>(result: ApiResponse<T>): ApiResponse<T> {
    return {
        ...result,
        message: result.message || apiStatusCodeMessage[result.status] || 'Unknown Error',
    };
}

export async function handleErrorResponse(response: AxiosResponse<ApiResponse>) {
    if (response.data.status === ApiStatusCode.Unauthorized) {
        // await signOut()
        return Promise.reject(new Error('Unauthorized'))
    }

    if (response.data.status !== ApiStatusCode.Success) {
        return Promise.reject(new Error(response.data.message))
    }
}