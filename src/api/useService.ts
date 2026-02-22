import { useState, useEffect, useCallback } from "react";
import axios  from "axios";
import { HttpMethodEnum } from "./types";

type ServiceProps = {
    url: string;
    method?: HttpMethodEnum;
    payload?: any;
    autoLoad?: boolean;
    config?: any;
};

function useServices(props: ServiceProps) {
    const { url, method = HttpMethodEnum.GET, payload = null, autoLoad = false, config } = props;
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>(null);

    const request = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios({
                url,
                method,
                data: payload,
                ...config,
            });
            setData(response.data?.data ?? response?.data);
            return data;
        } catch (err) {
            console.error("API request error:", err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [url, method, payload, config]);

    useEffect(() => {
        if (autoLoad) {
            request();
        }
    }, [autoLoad]);

    return {
        data,
        loading,
        error,
        request,
    };
}

export default useServices;