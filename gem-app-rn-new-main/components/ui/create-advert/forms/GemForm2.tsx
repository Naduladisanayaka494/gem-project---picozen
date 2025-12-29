import {useAppForm} from "@/components/ui/forms";
import HPaddedView from "@/components/ui/HPaddedView";
import {Box} from "@/components/ui/box";
import {Button} from "@/components/ui/button";
import {Text} from "@/components/ui/text";
import {Spinner} from "@/components/ui/spinner";
import {capitalCase} from "change-case";

export default function GemForm2(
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
            gemType: '',
            caratWeight: "",
            gemTreatment: "",
            gemQuality: "",
            gemShape: ""
        },
    })

    return <>
        <HPaddedView className={"mt-5"}>
            <form.AppForm>
                <Box className={"flex flex-col gap-y-5"}>
                    <form.AppField
                        name={"gemType"}
                    >
                        {(field) => <field.GemType label={capitalCase(field.name)} required items={[
                            "Diamond",
                            "Garnets",
                            "Rubies",
                            "Aquamarines",
                            "Sapphires",
                            "Peridots",
                            "Emeralds",
                            "Tourmalines",
                            "Amethysts",
                            "Tanzanities",
                            "Topz",
                            "Critrines",
                            "Opal",
                            "Pearls"
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"caratWeight"}
                    >
                        {(field) => <field.GemWeight label={capitalCase(field.name)} required items={[
                            "Less than 1 Carat",
                            "1 to 2 Carats",
                            "2 to 5 Carats",
                            "5 to 10 Carats",
                            "More than 10 Carats",
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"gemTreatment"}
                    >
                        {(field) => <field.GemTreatment label={capitalCase(field.name)} required items={[
                            "Natural (Untreated)",
                            "Heat Treated",
                            "Oiled",
                            "Fracture Filled",
                            "Synthetic"
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"gemQuality"}
                    >
                        {(field) => <field.GemQuality label={capitalCase(field.name)} required items={[
                            "Medium",
                            "High",
                            "Commercial"
                        ]}/>}
                    </form.AppField>
                    <form.AppField
                        name={"gemShape"}
                    >
                        {(field) => <field.GemShape label={capitalCase(field.name)} required items={[
                            "Rough",
                            "Faceted",
                            "Cabochon",
                            "Beads"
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
                        Next
                    </Text>}
                    {nextLoading && <Spinner/>}
                </Button>
            </Box>
        </HPaddedView>
    </>
}