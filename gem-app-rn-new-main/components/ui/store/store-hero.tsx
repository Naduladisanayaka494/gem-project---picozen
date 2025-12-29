import { Box } from '@/components/ui/box';
import { Image } from '@/components/ui/image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet } from 'react-native';
import HPaddedView from '@/components/ui/HPaddedView';
import { ArrowLeft, Edit, Plus, CircleX } from 'lucide-react-native';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import clsx from 'clsx';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import EditStoreFragment from '@/components/fragments/edit/edit-store-fragment';

export default function StoreHero(props: {
    logoImageURL: string;
    bannerImageURL: string;
    storeId: string;
    storeName: string;
    description: string;
    phoneNumber: string;
    country: string;
    isFollowing: boolean;
    onFollowToggle?: () => void;
    isMyStore?: boolean;
    isAdmin?: boolean;
}) {
    const router = useRouter();

    useEffect(() => {
        console.log('logo', props.logoImageURL);
        console.log('banner', props.bannerImageURL);
    });

    return (
        <Box
            className={'w-full relative'}
            style={{
                aspectRatio: 16 / 12
            }}
        >
            <Image
                className={'w-full h-full'}
                source={{
                    uri: props.bannerImageURL
                }}
            />
            <Box className={'absolute bottom-0 w-full h-full z-10'}>
                <LinearGradient
                    // Background Linear Gradient
                    colors={['transparent', '#000']}
                    style={styles.background}
                />
            </Box>
            <Box
                className={
                    'absolute bottom-0 w-full h-full z-20 flex flex-col py-5'
                }
            >
                <HPaddedView className={'flex flex-row'}>
                    <Pressable
                        onPress={router.back}
                        className={
                            'w-12 h-12 rounded-lg bg-white flex flex-row items-center justify-center'
                        }
                    >
                        <ArrowLeft />
                    </Pressable>
                    {props.isMyStore && (
                        <EditStoreFragment
                            id={props.storeId}
                            title={props.storeName}
                            description={props.description}
                            phoneNumber={props.phoneNumber}
                            country={props.country}
                        />
                    )}
                </HPaddedView>
                <HPaddedView
                    className={
                        'flex flex-row mt-auto gap-x-5 items-center justify-between'
                    }
                >
                    <Box className={'flex flex-col gap-y-1'}>
                        <Image
                            className={
                                'w-32 h-32 rounded-full border-2 border-white'
                            }
                            source={{
                                uri: props.logoImageURL
                            }}
                        />
                        <Heading className={'text-white my-auto'} size={'xl'}>
                            {props.storeName}
                        </Heading>
                        <Text className={'text-white'}>
                            {props.description}
                        </Text>
                    </Box>
                    {!props.isAdmin && !props.isMyStore && (
                        <Pressable
                            onPress={props.onFollowToggle}
                            className={clsx({
                                'flex flex-row items-center justify-center rounded-full px-5 py-2 gap-x-1': true,
                                'bg-white': !props.isFollowing,
                                'bg-primary-200': props.isFollowing
                            })}
                        >
                            <Text
                                className={clsx({
                                    'text-black': !props.isFollowing,
                                    'text-secondary-500 font-semibold':
                                        props.isFollowing
                                })}
                            >
                                {!props.isFollowing ? 'Follow' : 'Following'}
                            </Text>
                            {!props.isFollowing && <Plus size={16} />}
                        </Pressable>
                    )}
                </HPaddedView>
            </Box>
        </Box>
    );
}

const styles = StyleSheet.create({
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: '100%'
    }
});
