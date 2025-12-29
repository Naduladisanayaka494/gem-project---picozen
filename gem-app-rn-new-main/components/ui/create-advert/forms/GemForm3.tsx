import {useAppForm} from "@/components/ui/forms";
import HPaddedView from "@/components/ui/HPaddedView";
import {Box} from "@/components/ui/box";
import {Button} from "@/components/ui/button";
import {Text} from "@/components/ui/text";
import {Spinner} from "@/components/ui/spinner";
import {capitalCase} from "change-case";

export default function GemForm3(
    {
        nextLoading,
        goToNextPage,
    }: {
        nextLoading: boolean,
        goToNextPage: () => void,
    }
) {
    const form = useAppForm({
        defaultValues: {
            clarity: '',
            cut: '',
            color: '',
            certifications: '',
        },
    })

    return <>
        <HPaddedView className={"mt-5"}>
            <form.AppForm>
                <Box className={"flex flex-col gap-y-5"}>
                    <form.AppField
                        name={"clarity"}
                    >
                        {(field) => <field.GemClarity label={capitalCase(field.name)} required items={[
                            {
                                text: "FL",
                                subText: "Flawless"
                            },
                            {
                                text: "IF",
                                subText: "Internally Flawless"
                            },
                            {
                                text: "VVS1, VVS2",
                                subText: "Very Very Slightly Included"
                            },
                            {
                                text: "VS1, VS2",
                                subText: "Very Slightly Included"
                            },
                            {
                                text: "SI1, SI2",
                                subText: "Slightly Included"
                            },
                            {
                                text: "I1,I2,I3",
                                subText: "Included"
                            }
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"cut"}
                    >
                        {(field) => <field.GemCut label={capitalCase(field.name)} required items={[
                            "Round",
                            "Oval",
                            "Square",
                            "Pentagon",
                            "Hexagon",
                            "Octagon",
                            "Diamond",
                            "Pentagonal",
                            "Hexagonal",
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"color"}
                    >
                        {(field) => <field.GemColor label={capitalCase(field.name)} required items={[
                            {
                                text: "Blue",
                                className: "bg-blue-400 border-[1px] border-blue-600"
                            },
                            {
                                text: "Red",
                                className: "bg-red-400 border-[1px] border-red-600"
                            },
                            {
                                text: "Green",
                                className: "bg-green-400 border-[1px] border-green-600"
                            },
                            {
                                text: "Purple",
                                className: "bg-purple-400 border-[1px] border-purple-600"
                            }
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"certifications"}
                    >
                        {(field) => <field.GemCertification label={capitalCase(field.name)} required items={[
                            "GIA Certified",
                            "IGI Certified",
                            "AGS Certified",
                            "HRD Certified"
                        ]}/>}
                    </form.AppField>
                </Box>
            </form.AppForm>
        </HPaddedView>
        <HPaddedView className={"mt-10"}>
            <Box className={"flex flex-row justify-between w-full"}>
                <Button className={"w-[48%] bg-typography-200"} action={"default"} onPress={() => {
                }} variant={"link"}>
                    <Text className={"text-typography-700"}>
                        Cancel
                    </Text>
                </Button>
                <Button className={"w-[48%]"}
                        action={"secondary"}
                        onPress={goToNextPage}
                        variant={"solid"}>
                    {!nextLoading && <Text className={"text-white"}>
                        Create Advert
                    </Text>}
                    {nextLoading && <Spinner/>}
                </Button>
            </Box>
        </HPaddedView>
    </>
}