import { useState, useEffect } from "react";
import { api } from "@/lib/api";

interface HookResult<T> {
    data: T | undefined;
    error: Error | undefined;
    isLoading: boolean;
}

export function useApi<T>(url: string): HookResult<T> {
    const [data, setData] = useState<T>();
    const [error, setError] = useState<Error | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        api.get(url)
            .then(({ data }) => setData(data))
            .catch((e) => {
                setIsLoading(false);
                setError(e);
            })
            .finally(() => setIsLoading(false));
    }, [url]);

    return { data, error, isLoading };
}
