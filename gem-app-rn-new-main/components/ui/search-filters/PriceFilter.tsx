import {Box} from "@/components/ui/box";
import HPaddedView from "@/components/ui/HPaddedView";
import {Input, InputField} from "@/components/ui/input"
import {Text} from "@/components/ui/text";
import {Heading} from "@/components/ui/heading";

export default function PriceFilter() {
    return <HPaddedView className={"w-full flex flex-col gap-y-2"}>
        <Heading size={"sm"}>
            Price
        </Heading>
        <Box className={"flex flex-row gap-x-5"}>
            <Box className={"flex-1 grow shrink flex flex-col gap-y-0.5"}>
                <Text className={"text-sm font-medium"}>
                    Min
                </Text>
                <Input
                    variant="outline"
                    size="md"
                    className={"rounded-lg"}
                    isDisabled={false}
                    isInvalid={false}
                    isReadOnly={false}
                >
                    <InputField placeholder="Amount"/>
                </Input>
            </Box>
            <Box className={"flex-1 grow shrink flex flex-col gap-y-0.5"}>
                <Text className={"text-sm font-medium"}>
                    Max
                </Text>
                <Input
                    variant="outline"
                    size="md"
                    className={"rounded-lg"}
                    isDisabled={false}
                    isInvalid={false}
                    isReadOnly={false}
                >
                    <InputField placeholder="Amount"/>
                </Input>
            </Box>
        </Box>
    </HPaddedView>
}