import {Heading} from "@/components/ui/heading";
import HPaddedView from "@/components/ui/HPaddedView";
import {ChevronUpIcon, ChevronDownIcon, CheckIcon, Icon} from "@/components/ui/icon"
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

export default function GemTypeFilter(
    props: {
        items: string[]
    }
) {

    const [isExpanded, setIsExpanded] = useState(true);
    const selectedCount = 2;

    return <HPaddedView className={"w-full flex flex-col gap-y-1"}>
        <Pressable className={"flex flex-row justify-center align-middle py-3"}
                   onPress={() => setIsExpanded(!isExpanded)}>
            <Heading size={"sm"} className={"mr-2"}>
                Gem Type
            </Heading>
            <Badge size="md" variant="solid" action="muted"
                   className={`rounded-lg my-auto mr-auto ${selectedCount > 0 ? "bg-primary-300" : ""}`}>
                <BadgeText className={`${selectedCount > 0 ? "text-secondary-500" : ""}`}>2 Selected</BadgeText>
            </Badge>
            {!isExpanded && <Icon as={ChevronDownIcon} className={"my-auto"}/>}
            {isExpanded && <Icon as={ChevronUpIcon} className={"my-auto"}/>}
        </Pressable>
        {isExpanded && <Box className={"flex flex-row flex-wrap"}>
            {props.items.map((i, index) => <Box key={i}
                                                className={`flex flex-row w-1/2 py-2 ${index % 2 === 0 ? "" : "pl-3"}`}>
                <Checkbox size="md" isInvalid={false} isDisabled={false} value={i}>
                    <CheckboxIndicator className={"rounded-lg"}>
                        <CheckboxIcon as={CheckIcon}/>
                    </CheckboxIndicator>
                    <CheckboxLabel className={"text-md font-medium"}>{i}</CheckboxLabel>
                </Checkbox>
            </Box>)}
        </Box>}
    </HPaddedView>
}