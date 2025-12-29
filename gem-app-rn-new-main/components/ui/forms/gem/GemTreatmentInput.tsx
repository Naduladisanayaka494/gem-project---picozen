import {Box} from "@/components/ui/box";
import {useState} from "react";
import {VStack} from "@/components/ui/vstack";
import {useFieldContext} from "@/components/ui/forms/context";
import {HStack} from "@/components/ui/hstack";
import {Text} from "@/components/ui/text";
import {chunk} from "underscore"

import SelectableBox from "@/components/ui/search-filters/util/SelectableBox";

export default function GemTreatmentInput(
    props: {
        label: string;
        placeholder?: string;
        required?: boolean,
        items: string[]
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
                    key={i}
                    className={"w-[48%] h-12 rounded-lg bg-typography-100/40 border-typography-100 border-[1px] flex flex-row"}
                    selectedClassName={"bg-primary-100 border-primary-300"}
                >
                    <Text className={"mx-auto my-auto text-typography-500 font-medium"}>
                        {i}
                    </Text>
                </SelectableBox>)}
            </Box>)}
        </Box>

    </VStack>
}