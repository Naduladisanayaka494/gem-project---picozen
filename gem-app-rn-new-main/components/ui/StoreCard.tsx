import { View } from 'react-native';
import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Badge, BadgeText } from '@/components/ui/badge';
import { GemType, JewelleryCategory } from '@/gql';
import { formatShortCurrency } from '@/util';
import { Box } from '@/components/ui/box';
import { Link } from 'expo-router';
import { storeListedItemsText } from '@/util';
import { Star } from 'lucide-react-native';
import { formatShortNumber } from '@/util';

export default function StoreCard(props: {
    title: string;
    imageURL: string;
    soldItems: number;
    ratings: number;
    reviews: number;
}) {
    return (
        <View className="flex flex-col gap-y-1 grow shrink">
            <View className="w-full" style={{ aspectRatio: 1 }}>
                <Image
                    source={{
                        uri: props.imageURL
                    }}
                    alt={props.title}
                    className="w-full h-full rounded-full border-[1px] border-typography-100"
                    resizeMode="cover"
                />
            </View>
            <Heading size="lg" className="text-typography-700 text-center">
                {props.title}
            </Heading>
            <Box className={'flex flex-row justify-center'}>
                <Text className={'my-auto'}>
                    {storeListedItemsText(props.soldItems)} listings
                </Text>
            </Box>
            <Box
                className={'flex flex-row items-center gap-x-1 justify-center'}
            >
                <Star size={'14'} stroke={'#FFE500'} fill={'#FFE500'} />
                <Text>
                    {props.ratings} ({formatShortNumber(props.reviews)})
                </Text>
            </Box>
        </View>
    );
}
