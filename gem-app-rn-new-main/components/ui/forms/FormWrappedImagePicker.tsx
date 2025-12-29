import { useFieldContext } from '@/components/ui/forms/context';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { Box } from '@/components/ui/box';
import * as ImagePicker from 'expo-image-picker';
import { Pressable, ScrollView } from 'react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Image } from '@/components/ui/image';
import { CircleX } from 'lucide-react-native';
import clsx from 'clsx';
import { Spinner } from '@/components/ui/spinner';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { useAuth } from '@clerk/clerk-expo';
import axios, { isCancel } from 'axios';
import { Buffer } from 'buffer';

function removeAtIndex<T>(array: T[], index: number): T[] {
    return [...array.slice(0, index), ...array.slice(index + 1)];
}

type ImageStatus = 'idle' | 'uploading' | 'uploaded' | 'error';

function ImagePreviewUploadBox(props: {
    imageURL: string;
    imageBase64: string;
    imageMimeType: string;
    isFocused: boolean;
    onPress?: () => void;
    onRemove: () => void;
    onStatusChange?: (status: ImageStatus, uploadedId?: string) => void;
}) {
    const { onStatusChange } = props;
    const abortController = useRef(new AbortController());
    const [status, setStatus] = useState<ImageStatus>('idle');
    const [uploadedId, setUploadedId] = useState<string | null>(null);

    const { getToken } = useAuth();

    useEffect(() => {
        if (onStatusChange) {
            if (status === 'uploaded' && uploadedId !== null) {
                onStatusChange(status, uploadedId);
            } else {
                onStatusChange(status);
            }
        }
    }, [status, uploadedId]);

    const startUpload = useCallback(async () => {
        try {
            const buffer = Buffer.from(props.imageBase64, 'base64');
            const res = await axios.post(
                `${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files`,
                buffer,
                {
                    signal: abortController.current.signal,
                    headers: {
                        'Content-Type': props.imageMimeType,
                        Authorization: `Bearer ${await getToken()}`
                    }
                }
            );
            return res.data;
        } catch (e) {
            console.error(e);
            throw e;
        }
    }, []);

    useEffect(() => {
        if (status === 'idle') {
            startUpload()
                .then((data) => {
                    setUploadedId(data.data.id);
                    setStatus('uploaded');
                })
                .catch((e) => {
                    if (isCancel(e)) {
                        console.log('upload cancelled');
                    } else {
                        console.error(e);
                        setStatus('error');
                    }
                });
            setStatus('uploading');
        }
    }, []);

    return (
        <Pressable onPress={props.onPress}>
            <Box className={'flex flex-col gap-y-1'}>
                <Box className={'relative'}>
                    <Image
                        className={clsx({
                            'h-16 w-16 rounded-lg': true,
                            'opacity-80': status === 'uploading'
                        })}
                        source={{
                            uri: props.imageURL
                        }}
                    />
                    <Box
                        className={
                            'absolute top-0 left-0 h-16 w-16 flex flex-row justify-center items-center'
                        }
                    >
                        {status === 'uploading' && <Spinner color={'white'} />}
                        {status === 'uploaded' && (
                            <FontAwesome6
                                iconStyle={'solid'}
                                name={'circle-check'}
                                size={20}
                                color={'white'}
                            />
                        )}
                        {status === 'error' && (
                            <MaterialIcons
                                name={'error'}
                                size={20}
                                color={'orange'}
                            />
                        )}
                    </Box>
                    {props.isFocused && (
                        <Pressable
                            onPress={() => {
                                if (status === 'uploading') {
                                    abortController.current.abort();
                                }
                                props.onRemove();
                            }}
                            className={
                                'absolute -top-2 -right-2 z-20 bg-white rounded-full '
                            }
                        >
                            <CircleX className={''} color={'#979797'} />
                        </Pressable>
                    )}
                </Box>
                {status === 'uploading' && (
                    <Text className={'text-sm'}>Upload...</Text>
                )}
                {status === 'error' && (
                    <Text className={'text-sm text-red-500'}>Error</Text>
                )}
            </Box>
        </Pressable>
    );
}

type SelectedImage = {
    uri: string;
    base64: string;
    mimeType: string;
    status: ImageStatus;
    uploadedId?: string;
};

export enum OverallStatus {
    pending = 'pending',
    done = 'done',
    error = 'error'
}

export type ImageSelectorData = {
    status: OverallStatus;
    uploadedIds?: string[];
};
export default function FormWrappedImagePicker(props: {
    label: string;
    maxImages?: number;
    required?: boolean;
    error?: string;
    overridePlaceholder?: string;
}) {
    const field = useFieldContext<ImageSelectorData>();

    const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    useEffect(() => {
        const completedCount = selectedImages.filter(
            (i) => i.status === 'uploaded'
        ).length;

        const errorCount = selectedImages.filter(
            (i) => i.status === 'error'
        ).length;

        let status: OverallStatus = OverallStatus.pending;

        if (completedCount === selectedImages.length) {
            field.handleChange({
                status: OverallStatus.done,
                uploadedIds: selectedImages.map((i) => i.uploadedId!)
            });
            return;
        }
        if (errorCount > 0) {
            status = OverallStatus.error;
        }

        field.handleChange({
            status
        });
    }, [selectedImages]);
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            base64: true,
            quality: 1,
            selectionLimit: props.maxImages,
            allowsMultipleSelection: true
        });

        if (!result.canceled) {
            const newSelected = result.assets
                .filter((i) => i.uri && i.base64 && i.mimeType)
                .map((a) => ({
                    uri: a.uri,
                    base64: a.base64,
                    mimeType: a.mimeType,
                    status: 'idle'
                })) as SelectedImage[];

            setSelectedImages((existing) => [...existing, ...newSelected]);
        }
    };

    return (
        <VStack space={'xs'}>
            <HStack space="xs">
                <Text>{props.label}</Text>
                {props.required && (
                    <Text className={'text-xl text-red-500'}>*</Text>
                )}
            </HStack>
            {((props.maxImages && selectedImages.length < props.maxImages) ||
                !props.maxImages) && (
                <Pressable
                    onPress={pickImage}
                    className={
                        'w-full bg-primary-100/20 flex flex-col p-12 rounded-lg border-dashed border-typography-300 border-[1px]'
                    }
                >
                    <Text className={'mx-auto my-auto'}>
                        {props.overridePlaceholder || 'Select Images'}
                    </Text>
                </Pressable>
            )}
            {selectedImages.length > 0 && (
                <ScrollView
                    horizontal={true}
                    showsHorizontalScrollIndicator={true}
                >
                    <Box className={'flex flex-row gap-x-3 mt-3'}>
                        {selectedImages.map((i, index) => (
                            <ImagePreviewUploadBox
                                key={index}
                                imageURL={i.uri}
                                imageBase64={i.base64}
                                imageMimeType={i.mimeType}
                                isFocused={focusedIndex === index}
                                onPress={() => {
                                    if (focusedIndex === index) {
                                        setFocusedIndex(null);
                                    } else {
                                        setFocusedIndex(index);
                                    }
                                }}
                                onStatusChange={(status, uploadedId) => {
                                    const newArr = Array.from(selectedImages);
                                    newArr[index].status = status;
                                    newArr[index].uploadedId = uploadedId;

                                    setSelectedImages(newArr);
                                }}
                                onRemove={() => {
                                    setSelectedImages(
                                        removeAtIndex(selectedImages, index)
                                    );
                                }}
                            />
                        ))}
                    </Box>
                </ScrollView>
            )}
            {props.error && (
                <Text className={'text-red-500'}>{props.error}</Text>
            )}
        </VStack>
    );
}
