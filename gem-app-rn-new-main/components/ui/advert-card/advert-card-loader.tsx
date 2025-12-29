import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdvertCardLoader() {
    return (
        <Box className={'flex flex-col gap-y-2 grow shrink'}>
            <Box className="w-full" style={{ aspectRatio: 1 }}>
                <Skeleton className="h-full w-full rounded-xl" />
            </Box>
            <Box className={'w-2/3 h-4'}>
                <Skeleton className="h-full w-full rounded-xl" />
            </Box>
            <Box className={'w-1/3 h-4'}>
                <Skeleton className="h-full w-full rounded-xl" />
            </Box>
        </Box>
    );
}
