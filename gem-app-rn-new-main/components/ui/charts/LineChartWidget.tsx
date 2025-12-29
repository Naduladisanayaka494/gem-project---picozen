import FloatingSection from "@/components/ui/FloatingSection";
import {Text} from "@/components/ui/text";
import {Heading} from "@/components/ui/heading";
import {LineChart} from "react-native-gifted-charts";
import clsx from "clsx";
import {twMerge} from "tailwind-merge";
import {Box} from "@/components/ui/box";
import {useEffect, useRef, useState} from "react";
import {Spinner} from "@/components/ui/spinner";
import {findNodeHandle, UIManager, View} from "react-native";

export default function LineChartWidget(props: {
    dataPoints: {
        value: number;
    }[],
    value: string,
    title: string,
    className?: string
}) {

    const boxRef = useRef<View>(null);

    const [calcReady, setCalcReady] = useState(false);

    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);

    useEffect(() => {

        boxRef.current?.measure((x, y, width, height, pageX, pageY) => {
            setWidth(width);
            setHeight(height);
            setTimeout(() => {
                setCalcReady(true);
            }, 1200)
        });
    }, []);

    return <FloatingSection className={
        clsx({
            [twMerge("w-full h-full pl-3 py-2 flex flex-col", props.className)]: true,
        })
    }>
        <Text>
            {props.title}
        </Text>
        <Heading>
            {props.value}
        </Heading>
        <Box className={"h-28 flex flex-col"} ref={boxRef}>
            {calcReady && <LineChart data={props.dataPoints}
                                     areaChart
                                     startFillColor="#75FFC5"
                                     endFillColor="#FFF"
                                     thickness={6}
                                     color="#75FFC5"
                                     hideDataPoints={true}
                                     height={height}
                                     spacing={
                                         Math.ceil(width / props.dataPoints.length)
                                     }
                                     width={width}
                                     initialSpacing={0}
                                     endSpacing={0}
                                     hideAxesAndRules={true}
                                     hideRules
                                     yAxisTextStyle={{display: 'none'}}
                                     xAxisLabelTextStyle={{display: 'none'}}
                                     showVerticalLines={false}
                                     isAnimated={true}
                                     yAxisLabelWidth={0}
                                     curved
            />}
            {!calcReady && <Spinner className={"mx-auto my-auto"}/>}
        </Box>
    </FloatingSection>
}