import {Platform, Pressable, ScrollView, View} from "react-native";
import {Image} from "@/components/ui/image";
import {useState} from "react";
import {Box} from "@/components/ui/box";
import {GemColor} from "@/gql";
import GemColorBadge from "@/components/ui/GemColorBadge";
import ImageView from "react-native-image-viewing";
import GemCutBadge from "@/components/gem-cut-badge";

export default function GemAdvertImage(props: {
    imageURLs: string[]
    gemColor: GemColor
}) {

    const [imageIndex, setImageIndex] = useState(0);
    const [isLightboxVisible, setIsLightboxVisible] = useState(false);

    return <View className="w-full relative" style={{aspectRatio: 1}}>
        <Pressable className={"w-full h-full"} onPress={() => setIsLightboxVisible(true)}>
            <Image
                source={{
                    uri: props.imageURLs[imageIndex]
                }}
                className="w-full h-full"
                resizeMode="cover"
            />
        </Pressable>
        <Box className={"absolute bottom-5 left-0 w-full flex flex-row justify-between px-5 gap-x-5"}>
            <ScrollView horizontal={true} className={"flex-1"}>
                <Box className={"flex flex-row gap-x-1"}>
                    {props.imageURLs.map((i, index) => (
                        <Pressable key={i} onPress={() => {
                            if (imageIndex === index) {
                                setIsLightboxVisible(true)
                            }
                            setImageIndex(index)
                        }}>
                            <Image source={{uri: i}}
                                   className={`h-14 w-14 rounded-lg shadow-2xl ${imageIndex === index ? "border-primary-500" : "border-white/40"} border-2`}/>
                        </Pressable>
                    ))}
                </Box>
            </ScrollView>
            <Box className={'rounded-full bg-white p-3 flex flex-row gap-x-3'}>
                <GemCutBadge gemCut={"TRILLION"}/>
                <GemColorBadge gemColor={props.gemColor}/>
            </Box>
        </Box>
        <ImageView images={props.imageURLs.map(i => ({uri: i}))}
                   imageIndex={imageIndex}
                   visible={isLightboxVisible}
                   presentationStyle={Platform.OS === 'ios' ? 'fullScreen' : 'overFullScreen'}
                   onRequestClose={() => setIsLightboxVisible(false)}
                   swipeToCloseEnabled={true}
        />
    </View>
}