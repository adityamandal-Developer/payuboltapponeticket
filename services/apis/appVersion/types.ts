// GET APP VERSION PAYLOAD
export type GetAppVersionApiPayload = {
    platform: string;
}

// GET APP VERSION RESPONSE
export type GetAppVersionApiResponse = {
    status: 'success' | 'error';
    message: string;
    versionInfo: {
        platform: string;
        latestVersion: string;
        forceUpdate: boolean;
        createdAt: string;
        updatedAt: string;
    }
}


