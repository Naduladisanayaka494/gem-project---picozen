import {CircleIcon} from "@/components/ui/icon"
import {Box} from "@/components/ui/box";
import {useState} from "react";
import {VStack} from "@/components/ui/vstack";
import {useFieldContext} from "@/components/ui/forms/context";
import {HStack} from "@/components/ui/hstack";
import {Text} from "@/components/ui/text";
import {
    Radio,
    RadioGroup,
    RadioIndicator,
    RadioLabel,
    RadioIcon,
} from "@/components/ui/radio"

export default function GemWeightInput(
    props: {
        label: string;
        placeholder?: string;
        required?: boolean,
        items: string[]
    }
) {

    const [isExpanded, setIsExpanded] = useState(true);
    const selectedCount = 2;

    const field = useFieldContext<string>()

    return <VStack space={"xs"}>
        <HStack space="xs">
            <Text className={"font-bold"}>
                {props.label}
            </Text>
            {props.required && <Text className={"text-xl text-red-500"}>*</Text>}
        </HStack>
        <RadioGroup>
            <Box className={"flex flex-row flex-wrap"}>
                {props.items.map((i, index) => <Box key={i}
                                                    className={`flex flex-row w-1/2 py-2 ${index % 2 === 0 ? "" : "pl-3"}`}>
                    <Radio value={i} size="md" isInvalid={false} isDisabled={false}>
                        <RadioIndicator>
                            <RadioIcon as={CircleIcon}/>
                        </RadioIndicator>
                        <RadioLabel>{i}</RadioLabel>
                    </Radio>
                </Box>)}
            </Box>
        </RadioGroup>

    </VStack>
}