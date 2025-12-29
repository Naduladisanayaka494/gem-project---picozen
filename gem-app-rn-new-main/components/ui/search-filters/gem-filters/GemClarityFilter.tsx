import {Heading} from "@/components/ui/heading";
import HPaddedView from "@/components/ui/HPaddedView";
import {ChevronUpIcon, ChevronDownIcon, CheckIcon, Icon, CircleIcon} from "@/components/ui/icon"
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {useState} from "react";
import {Pressable} from "@/components/ui/pressable";
import SelectableBox from "../util/SelectableBox"
import {chunk} from "underscore"

export default function GemClarityFilter(
    props: {
        items: {
            text: string,
            subText: string,
        }[]
    }
) {

    const [isExpanded, setIsExpanded] = useState(true);
    const selectedCount = 2;

    return <HPaddedView className={"w-full flex flex-col gap-y-1"}>
        <Pressable className={"flex flex-row justify-center align-middle py-3"}
                   onPress={() => setIsExpanded(!isExpanded)}>
            <Heading size={"sm"} className={"mr-auto"}>
                Clarity
            </Heading>
            {!isExpanded && <Icon as={ChevronDownIcon} className={"my-auto"}/>}
            {isExpanded && <Icon as={ChevronUpIcon} className={"my-auto"}/>}
        </Pressable>
        {isExpanded && <Box className={"flex flex-col gap-y-3"}>
            {chunk(props.items, 2).map((chunkArr, index) => <Box key={index}
                                                                 className={"flex flex-row w-full gap-x-3 justify-between"}>
                {chunkArr.map(i => <SelectableBox
                    key={i.text}
                    className={"w-[48%] px-3 py-2 rounded-lg bg-typography-100/40 border-typography-100 border-[1px] flex flex-col"}
                    selectedClassName={"bg-primary-100 border-primary-300"}
                >
                    <Text className={"my-auto text-typography-500 font-medium"}>
                        {i.text}
                    </Text>
                    <Text className={"my-auto text-typography-500 text-sm"}>
                        {i.subText}
                    </Text>
                </SelectableBox>)}
            </Box>)}
        </Box>
        }
    </HPaddedView>
}