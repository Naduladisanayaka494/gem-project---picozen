import {View, StyleSheet, Platform} from "react-native";
import {Image} from "@/components/ui/image";
import {Text} from "@/components/ui/text";
import {Heading} from "@/components/ui/heading";
import {Box} from "@/components/ui/box";
import {Avatar, AvatarFallbackText, AvatarImage} from "@/components/ui/avatar";
import Icon from '@react-native-vector-icons/fontisto'
import {useCallback, useState} from "react";
import {Pressable} from "@/components/ui/pressable";
import {Gesture, GestureDetector} from "react-native-gesture-handler";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    runOnJS, withTiming,
} from 'react-native-reanimated';
import ImageView from "react-native-image-viewing";

function randomScale() {
    const min = 14;   // represents 1.0
    const max = 25;   // represents 2.5
    const rand = Math.floor(Math.random() * (max - min + 1)) + min;
    return rand / 10;
}

function LightBox(props: {
    imageURLs?: string[];
    visible: boolean;
    imageIndex: number,
    onRequestClose: () => void;
    headerTitle: string
}) {

    if (props.imageURLs && props.imageURLs.length > 0) {
        return <ImageView
            images={props.imageURLs?.map(i => ({
                uri: i
            }))}
            imageIndex={props.imageIndex}
            visible={props.visible}
            presentationStyle={Platform.OS === 'ios' ? 'fullScreen' : 'overFullScreen'}
            onRequestClose={props.onRequestClose}
            swipeToCloseEnabled={true}
            // FooterComponent={() => {
            //     return <Box className={"py-20 flex flex-row w-full"}>
            //         <Text className={"mx-auto text-white text-xl"}>{props.headerTitle}</Text>
            //     </Box>
            // }}
        />
    } else {
        return ""
    }
}

function ImageGrid(
    props: {
        imageURLs?: string[];
        postTitle: string
    }
) {

    const [isLightboxVisible, setIsLightboxVisible] = useState(false);
    const [lightboxImageIndex, setLightboxImageIndex] = useState(0);

    if (props.imageURLs) {
        if (props.imageURLs.length === 1) {
            return <>
                <View className="w-full" style={{aspectRatio: 1}}>
                    <Pressable onPress={() => {
                        setLightboxImageIndex(0);
                        setIsLightboxVisible(true)
                    }}>
                        <Image
                            source={{
                                uri: props.imageURLs[0]
                            }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </Pressable>
                    <LightBox imageURLs={props.imageURLs}
                              visible={isLightboxVisible}
                              imageIndex={lightboxImageIndex}
                              onRequestClose={() => setIsLightboxVisible(false)}
                              headerTitle={props.postTitle}
                    />
                </View>
            </>
        }
        if (props.imageURLs.length === 2) {
            return <>
                <View className="w-full flex flex-row gap-x-1" style={{aspectRatio: 1}}>
                    <Pressable className={"grow shrink h-full"} onPress={() => {
                        setLightboxImageIndex(0);
                        setIsLightboxVisible(true)
                    }}>
                        <Image
                            source={{
                                uri: props.imageURLs[0]
                            }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </Pressable>
                    <Pressable className={"grow shrink h-full"} onPress={() => {
                        setLightboxImageIndex(1);
                        setIsLightboxVisible(true)
                    }}>
                        <Image
                            source={{
                                uri: props.imageURLs[1]
                            }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </Pressable>
                    <LightBox imageURLs={props.imageURLs}
                              visible={isLightboxVisible}
                              imageIndex={lightboxImageIndex}
                              onRequestClose={() => setIsLightboxVisible(false)}
                              headerTitle={props.postTitle}
                    />
                </View>
            </>
        }
        if (props.imageURLs.length === 3) {
            return <>
                <View className="w-full flex flex-row gap-x-1" style={{aspectRatio: 1}}>
                    <Pressable className={"grow shrink"} onPress={() => {
                        setLightboxImageIndex(0);
                        setIsLightboxVisible(true)
                    }}>
                        <Image
                            source={{
                                uri: props.imageURLs[0]
                            }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </Pressable>
                    <View className={"grow shrink h-full gap-y-1 flex flex-col"}>
                        <Pressable className={"grow shrink w-full"} onPress={() => {
                            setLightboxImageIndex(1);
                            setIsLightboxVisible(true)
                        }}>
                            <Image
                                source={{
                                    uri: props.imageURLs[1]
                                }}
                                className="h-full w-full"
                                resizeMode="cover"
                            />
                        </Pressable>
                        <Pressable className={"grow shrink w-full"} onPress={() => {
                            setLightboxImageIndex(2);
                            setIsLightboxVisible(true)
                        }}>
                            <Image
                                source={{
                                    uri: props.imageURLs[2]
                                }}
                                className="h-full w-full"
                                resizeMode="cover"
                            />
                        </Pressable>
                    </View>
                    <LightBox imageURLs={props.imageURLs}
                              visible={isLightboxVisible}
                              imageIndex={lightboxImageIndex}
                              onRequestClose={() => setIsLightboxVisible(false)}
                              headerTitle={props.postTitle}
                    />
                </View>
            </>
        }
        if (props.imageURLs.length === 4) {
            return <>
                <View className="w-full flex flex-row gap-x-1" style={{aspectRatio: 1}}>
                    <Pressable className={"grow shrink h-full"} onPress={() => {
                        setLightboxImageIndex(0);
                        setIsLightboxVisible(true)
                    }}>
                        <Image
                            source={{
                                uri: props.imageURLs[0]
                            }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </Pressable>
                    <View className={"grow shrink h-full gap-y-1 flex flex-col"}>
                        <Pressable className={"grow shrink w-full"} onPress={() => {
                            setLightboxImageIndex(1);
                            setIsLightboxVisible(true)
                        }}>
                            <Image
                                source={{
                                    uri: props.imageURLs[1]
                                }}
                                className="h-full w-full"
                                resizeMode="cover"
                            />
                        </Pressable>
                        <Pressable className={"grow shrink w-full"} onPress={() => {
                            setLightboxImageIndex(2);
                            setIsLightboxVisible(true)
                        }}>
                            <Image
                                source={{
                                    uri: props.imageURLs[2]
                                }}
                                className="h-full w-full"
                                resizeMode="cover"
                            />
                        </Pressable>
                        <Pressable className={"grow shrink w-full"} onPress={() => {
                            setLightboxImageIndex(3);
                            setIsLightboxVisible(true)
                        }}>
                            <Image
                                source={{
                                    uri: props.imageURLs[3]
                                }}
                                className="h-full w-full"
                                resizeMode="cover"
                            />
                        </Pressable>
                        <LightBox imageURLs={props.imageURLs}
                                  visible={isLightboxVisible}
                                  imageIndex={lightboxImageIndex}
                                  onRequestClose={() => setIsLightboxVisible(false)}
                                  headerTitle={props.postTitle}
                        />
                    </View>
                </View>
            </>
        } else {
            // No image
            return ""
        }
    } else {
        // No image
        return ""
    }


}

export default function SMPostCard(props: {
    title: string;
    imageURLs?: string[];
    description: string;
    isLiked: boolean;
    ownerName: string;
    ownerAvatarImageURL?: string;
    timeString: string
}) {
    const [isLiked, setIsLiked] = useState(props.isLiked);

    const heartAngle = useSharedValue("0deg");
    const scale = useSharedValue(0);
    const opacity = useSharedValue(0);

    const animateHeart = useCallback(() => {
        // heartScale.value = 1.8;

        const mainAnimationDuration = 300;
        const scaleValue = randomScale()

        opacity.value = 1;
        scale.value = withTiming(scaleValue, {duration: mainAnimationDuration}, () => {
            opacity.value = withTiming(0, {duration: 200}, () => {
                scale.value = 0;
                heartAngle.value = "0deg"
            });
        });

        heartAngle.value = withTiming("-20deg", {duration: mainAnimationDuration + 200});

        // heartScale.value = withSpring(1.8, {damping: 5, stiffness: 25}, () => {
        //     heartScale.value = withDelay(300, withSpring(0));
        // });
        // opacity.value = withTiming(0, {duration: 200}, () => {
        //     runOnJS(setIsLiked)(true);
        // });

        // heartAngle.value = withSpring("-25deg", undefined)
    }, [scale]);

    const toggleLike = useCallback(() => {
        setIsLiked(!isLiked);
    }, [isLiked, setIsLiked])

    const like = useCallback(() => {
        setIsLiked(true);
        animateHeart();
    }, [setIsLiked])

    const animatedHeartStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    scale: scale.value
                },
                {
                    rotate: heartAngle.value
                }
            ],
            opacity: opacity.value,
        };
    });

    const dTap = Gesture.Tap().numberOfTaps(2).onStart(() => {
        // console.log("double tap")
        runOnJS(like)()
    });

    return (
        <View className="flex flex-col gap-y-1 w-full">
            <Box className={"px-4 md:px-0 flex flex-row"}>
                <Avatar>
                    <AvatarFallbackText>{props.ownerName}</AvatarFallbackText>
                    <AvatarImage source={{uri: props.ownerAvatarImageURL}}/>
                </Avatar>
                <Box className={"flex flex-col ml-4"}>
                    <Heading size={"md"}>{props.ownerName}</Heading>
                    <Text size={"sm"}>{props.timeString}</Text>
                </Box>
            </Box>
            <Box className={"mt-2 px-4 md:px-0"}>
                <Heading size="md">{props.title}</Heading>
            </Box>
            {props.imageURLs && props.imageURLs.length > 0 && (
                <GestureDetector gesture={dTap}>
                    <Box className={"mt-2 relative md:rounded-xl overflow-hidden"}>
                        <ImageGrid imageURLs={props.imageURLs} postTitle={props.title}/>
                        <Box className={"absolute top-0 left-0 flex fle-row w-full h-full"}>
                            <Animated.View className={"my-auto mx-auto"}
                                           style={animatedHeartStyle}>
                                <Icon name="heart" size={60} color="#FE0135"/>
                            </Animated.View>
                        </Box>
                    </Box>
                </GestureDetector>
            )}
            <Box className={"px-4 md:px-0 flex flex-col"}>
                <Box className={"flex flex-row my-2"}>
                    {isLiked && <>
                        <Pressable onPress={toggleLike}>
                            <Icon name="heart" size={20} color="#FE0135"/>
                        </Pressable>
                        <Text className={"ml-5"}>
                            100 Likes
                        </Text>
                    </>}
                    {!isLiked && <>
                        <Pressable onPress={toggleLike}>
                            <Icon name="heart-alt" size={20} color="#979797"/>
                        </Pressable>
                        <Text className={"ml-5"}>
                            100 Likes
                        </Text>
                    </>}
                </Box>
                <Box>
                    <Text size="lg" className={"text-justify"}>{props.description}</Text>
                </Box>
            </Box>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    image: {
        width: '100%',
        height: 400,
    },
    heartContainer: {
        position: 'absolute',
        top: '40%',
        left: '40%',
        zIndex: 10,
    },
});