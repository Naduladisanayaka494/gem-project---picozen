import { useCallback, useEffect, useState } from 'react';

type UsePaginationArgs<T> = {
    page: number;
    hasMore: boolean;
    loadData: (page: number) => Promise<T[]> | T[];
};

export default function useInfiniteScrolling<T>({
    page: initialPage,
    hasMore,
    loadData
}: UsePaginationArgs<T>) {
    const [page, setPage] = useState(initialPage);
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown>(null);

    const goToNext = useCallback(() => {
        if (hasMore && !loading) setPage((p) => p + 1);
    }, [hasMore, loading]);

    const goToPrev = useCallback(() => {
        setPage((p) => Math.max(1, p - 1));
    }, []);

    const reset = useCallback(() => {
        setData([]);
        setPage(initialPage);
    }, [initialPage]);

    useEffect(() => {
        let canceled = false;
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await loadData(page);
                if (!canceled) setData(result);
            } catch (err) {
                if (!canceled) setError(err);
            } finally {
                if (!canceled) setLoading(false);
            }
        };
        fetchData();
        return () => {
            canceled = true;
        };
    }, [page, loadData]);

    return {
        page,
        data,
        loading,
        error,
        hasMore,
        goToNext,
        goToPrev,
        setPage,
        reset
    };
}
