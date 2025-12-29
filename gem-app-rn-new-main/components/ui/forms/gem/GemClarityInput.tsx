import {Box} from "@/components/ui/box";
import {useState} from "react";
import {VStack} from "@/components/ui/vstack";
import {useFieldContext} from "@/components/ui/forms/context";
import {HStack} from "@/components/ui/hstack";
import {Text} from "@/components/ui/text";
import {chunk} from "underscore"

import SelectableBox from "@/components/ui/search-filters/util/SelectableBox";

export default function GemClarityInput(
    props: {
        label: string;
        placeholder?: string;
        required?: boolean,
        items: {
            text: string,
            subText: string,
        }[]
    }
) {

    const field = useFieldContext<string>()

    return <VStack space={"xs"}>
        <HStack space="xs">
            <Text className={"font-bold"}>
                {props.label}
            </Text>
            {props.required && <Text className={"text-xl text-red-500"}>*</Text>}
        </HStack>
        <Box className={"flex flex-col gap-y-3"}>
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
    </VStack>
}