import { useContext } from 'react';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useQuery } from '@tanstack/react-query';
import FloatingSection from '@/components/ui/FloatingSection';
import { Heading } from '@/components/ui/heading';
import { Box } from '@/components/ui/box';
import StoreBadge from '@/components/ui/StoreBadge';
import { MessageSquareQuote, Star, UserRoundCheck } from 'lucide-react-native';
import { Skeleton } from '@/components/ui/skeleton';

export default function MyStoreFloatingSection() {
    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const { isLoading, data, error } = useQuery({
        queryKey: ['my-store'],
        queryFn: async () => {
            const data = await restAPIClient.GET('/seller/store', {
                headers: {
                    Authorization: `Bearer ${await getToken()}`
                }
            });
            if (data.error) {
                throw new Error(data.error.message);
            }
            return data.data;
        }
    });

    return (
        <FloatingSection className={'flex flex-col gap-y-5 p-4'}>
            <Heading size={'md'}>My Store</Heading>
            <Box className={'flex flex-row justify-evenly'}>
                {!isLoading && (
                    <>
                        <StoreBadge
                            icon={<Star />}
                            value={data?.data.rating + '' || '0'}
                            heading={'Rating'}
                        />
                        <StoreBadge
                            icon={<MessageSquareQuote />}
                            value={data?.data.reviewCount + '' || '0'}
                            heading={'Reviews'}
                        />
                        <StoreBadge
                            icon={<UserRoundCheck />}
                            value={data?.data.followerCount + '' || '0'}
                            heading={'Followers'}
                        />
                    </>
                )}
                {isLoading && (
                    <>
                        <Skeleton
                            className={
                                'w-20 h-20 rounded-full border-4 mx-auto border-white'
                            }
                        />
                        <Skeleton
                            className={
                                'w-20 h-20 rounded-full border-4 mx-auto border-white'
                            }
                        />
                        <Skeleton
                            className={
                                'w-20 h-20 rounded-full border-4 mx-auto border-white'
                            }
                        />
                    </>
                )}
            </Box>
        </FloatingSection>
    );
}
