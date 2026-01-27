import { useState } from "react";
import { toast } from "sonner";

const useFetch = <T>(cb: (...args: any[]) => Promise<T>) => {
    const [data, setData] = useState<T | undefined>(undefined);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);

    const fn = async (...args: any[]) => {
        setLoading(true);
        setError(null);
        try {
            const response = await cb(...args);
            setData(response)
            setError(null)
            return response;
        } catch (error: any) {
            setError(error);
            toast.error(error.message)
        } finally {
            setLoading(false);
        }
    };
    return { data, loading, error, fn, setData };
}
export default useFetch;