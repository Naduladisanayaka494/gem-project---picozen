import {ReactNode} from "react";
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export default function CustomSafeAreaView(props: {
    children: ReactNode;
}) {

    const insets = useSafeAreaInsets();

    return <View style={{
        paddingLeft: insets.left,
        paddingRight: insets.right,
        paddingTop: insets.top,
        backgroundColor: "#FFF"
    }}>
        {props.children}
    </View>
}
