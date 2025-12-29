import { Badge, BadgeText } from '@/components/ui/badge';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';
import { GemType, JewelleryCategory } from '@/gql';
import { formatShortCurrency } from '@/util';
import { Link } from 'expo-router';
import { View } from 'react-native';
import { useEffect } from 'react';

type Props = {
    id: string;
    title: string;
    imageURL: string;
    type: GemType | JewelleryCategory;
    price: number;
};

function Index(props: {
    id: string;
    title: string;
    imageURL: string;
    type: GemType | JewelleryCategory;
    price: number;
    isPending?: boolean;
}) {
    const { id, title, imageURL, type, price } = props;

    useEffect(() => {
        console.log('imageURL ->', imageURL);
    }, [imageURL]);

    return (
        <View className="flex flex-row gap-x-3 grow shrink">
            <View className="w-36" style={{ aspectRatio: 1 }}>
                <Image
                    source={{
                        uri: imageURL
                    }}
                    alt={title}
                    className="w-full h-full rounded-xl"
                    resizeMode="cover"
                />
            </View>
            <View className={'flex flex-col gap-y-1 grow shrink'}>
                <Text size="xl">{title}</Text>
                <Box className={'flex flex-row flex-wrap gap-x-2'}>
                    {props.isPending && (
                        <Badge
                            className="rounded-full w-fit flex flex-row px-3"
                            size="md"
                            action={'error'}
                        >
                            <BadgeText className="mx-auto">
                                Pending Approval
                            </BadgeText>
                        </Badge>
                    )}
                    <Badge
                        className="rounded-full w-fit flex flex-row px-3 bg-primary-100"
                        size="md"
                    >
                        <BadgeText className="mx-auto">{type}</BadgeText>
                    </Badge>
                </Box>

                <Heading size="lg" className="text-typography-700">
                    {formatShortCurrency(price)}
                </Heading>
            </View>
        </View>
    );
}

export default Index;
