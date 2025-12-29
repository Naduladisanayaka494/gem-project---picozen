import {Heading} from "@/components/ui/heading";
import HPaddedView from "@/components/ui/HPaddedView";
import {ChevronUpIcon, ChevronDownIcon, CheckIcon, Icon, CircleIcon} from "@/components/ui/icon"
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {useState} from "react";
import {Pressable} from "@/components/ui/pressable";
import SelectableBox from "../util/SelectableBox"
import {chunk} from "underscore"

export default function GemColorFilter(
    props: {
        items: {
            text: string,
            className: string,
        }[]
    }
) {

    const [isExpanded, setIsExpanded] = useState(true);
    const selectedCount = 2;

    return <HPaddedView className={"w-full flex flex-col gap-y-1"}>
        <Pressable className={"flex flex-row justify-center align-middle py-3"}
                   onPress={() => setIsExpanded(!isExpanded)}>
            <Heading size={"sm"} className={"mr-auto"}>
                Color
            </Heading>
            {!isExpanded && <Icon as={ChevronDownIcon} className={"my-auto"}/>}
            {isExpanded && <Icon as={ChevronUpIcon} className={"my-auto"}/>}
        </Pressable>
        {isExpanded && <Box className={"flex flex-col gap-y-3"}>
            {chunk(props.items, 4).map((chunkArr, index) => <Box key={index}
                                                                 className={"flex flex-row w-full gap-x-3 justify-between"}>
                {chunkArr.map(i => <SelectableBox
                    key={i.text}
                    className={"w-[23%] py-3 rounded-lg bg-typography-100/40 border-typography-100 border-[1px] flex flex-col gap-y-1.5"}
                    selectedClassName={"bg-primary-100 border-primary-300"}
                >
                    <Box className={"flex flex-row flex-1"}>
                        <Box className={`h-7 w-7 rounded-full ${i.className} my-auto mx-auto`}>

                        </Box>
                    </Box>
                    <Text className={"mx-auto my-auto text-typography-500 font-medium"}>
                        {i.text}
                    </Text>
                </SelectableBox>)}
            </Box>)}
        </Box>
        }
    </HPaddedView>
}