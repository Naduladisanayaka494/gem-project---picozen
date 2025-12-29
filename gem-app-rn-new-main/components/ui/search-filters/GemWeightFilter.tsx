import {Heading} from "@/components/ui/heading";
import HPaddedView from "@/components/ui/HPaddedView";
import {ChevronUpIcon, ChevronDownIcon, CheckIcon, Icon, CircleIcon} from "@/components/ui/icon"
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {useState} from "react";
import {Pressable} from "@/components/ui/pressable";
import {
    Checkbox,
    CheckboxIndicator,
    CheckboxLabel,
    CheckboxIcon,
} from "@/components/ui/checkbox"
import {Badge, BadgeText} from "@/components/ui/badge"
import {
    Radio,
    RadioGroup,
    RadioIndicator,
    RadioLabel,
    RadioIcon,
} from "@/components/ui/radio"

export default function GemWeightFilter(
    props: {
        items: string[]
    }
) {

    const [isExpanded, setIsExpanded] = useState(true);
    const selectedCount = 2;

    return <HPaddedView className={"w-full flex flex-col gap-y-1"}>
        <Pressable className={"flex flex-row justify-center align-middle py-3"}
                   onPress={() => setIsExpanded(!isExpanded)}>
            <Heading size={"sm"} className={"mr-auto"}>
                Carat Weight
            </Heading>
            {!isExpanded && <Icon as={ChevronDownIcon} className={"my-auto"}/>}
            {isExpanded && <Icon as={ChevronUpIcon} className={"my-auto"}/>}
        </Pressable>
        {isExpanded && <RadioGroup>
            <Box className={"flex flex-row flex-wrap"}>
                {props.items.map((i, index) => <Box key={i}
                                                    className={`flex flex-row w-1/2 py-2 ${index % 2 === 0 ? "" : "pl-3"}`}>
                    <Radio value={i} size="md" isInvalid={false} isDisabled={false}>
                        <RadioIndicator>
                            <RadioIcon as={CircleIcon}/>
                        </RadioIndicator>
                        <RadioLabel className={"text-md font-medium"}>{i}</RadioLabel>
                    </Radio>
                </Box>)}
            </Box>
        </RadioGroup>
        }
    </HPaddedView>
}