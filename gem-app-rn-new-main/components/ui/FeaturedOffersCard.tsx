import {Image} from "@/components/ui/image";
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {LinearGradient} from 'expo-linear-gradient';
import {StyleSheet} from 'react-native';

export default function FeaturedOffersCard(
    props: {
        imageURL: string
    }
) {
    return <Box
        className={"bg-purple-100 w-full flex flex-row rounded-xl overflow-hidden shadow-2xl relative"}>
        <Image className={`w-full h-[36rem]`} alt={"featured"} source={{
            uri: props.imageURL
        }}/>
        <Box
            className={"absolute bottom-0 h-44 bg-gradient-to-t from-secondary-300 to-transparent w-full flex flex-row"}>
            <LinearGradient
                // Background Linear Gradient
                colors={['transparent', '#22368C',]}
                style={styles.background}
            />
            <Box className={"my-auto w-full gap-y-1"}>
                <Text className={"text-2xl text-white font-bold text-center"}>
                    Blue Color Wednesday
                </Text>
                <Text className={"text-center text-white text-lg"}>
                    20 % Off for all blue colour{'\n'}
                    gems you purchase today !
                </Text>
            </Box>
        </Box>
    </Box>
}
const styles = StyleSheet.create({
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: "100%"
    },
});