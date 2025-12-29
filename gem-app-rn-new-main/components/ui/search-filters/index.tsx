import {useState} from "react";
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {FilterCategory} from "@/components/ui/search-filters/FilterTypes";
import PriceFilter from "@/components/ui/search-filters/PriceFilter";
import HPaddedView from "@/components/ui/HPaddedView";
import {Pressable} from "react-native";
import GemTypeFilter from "@/components/ui/search-filters/GemTypeFilter";
import GemWeightFilter from "@/components/ui/search-filters/GemWeightFilter";
import GemCutFilter from "@/components/ui/search-filters/gem-filters/GemCutFilter";
import GemTreatmentFilter from "@/components/ui/search-filters/gem-filters/GemTreatmentFilter";
import GemQualityFilter from "@/components/ui/search-filters/gem-filters/GemQualityFilter";
import GemShapeFilter from "@/components/ui/search-filters/gem-filters/GemShapeFilter";
import GemColorFilter from "@/components/ui/search-filters/gem-filters/GemColorFilter";
import GemClarityFilter from "@/components/ui/search-filters/gem-filters/GemClarityFilter";
import GemCertificationFilter from "@/components/ui/search-filters/gem-filters/GemCertificationFilter";
import GemCountryFilter from "@/components/ui/search-filters/gem-filters/GemCountryFilter";
import JewelleryCategoryFilter from "@/components/ui/search-filters/jewellery-filters/JewelleryCategoryFilter";
import JewellerySizeFilter from "@/components/ui/search-filters/jewellery-filters/JewellerySizeFilter";
import JewelleryMaterialFilter from "@/components/ui/search-filters/jewellery-filters/JewelleryMaterialFilter";
import JewelleryMaterialQualityFilter
    from "@/components/ui/search-filters/jewellery-filters/JewelleryMaterialQualityFilter";
import JewelleryOccasionFilter from "@/components/ui/search-filters/jewellery-filters/JewelleryOccasionFilter";

function SelectorPill(props: {
    text: string;
    isSelected?: boolean;
    onPress?: () => void;
}) {
    return <Pressable onPress={props.onPress}
                      className={`p-2 w-1/3 ${props.isSelected ? "bg-primary-300" : ""} rounded-lg flex flex-row`}>
        <Text className={`mx-auto font-bold ${props.isSelected ? "text-secondary-500" : "text-typography-400"}`}>
            {props.text}
        </Text>
    </Pressable>
}

export default function SearchFilters() {

    const [filterCategory, setFilterCategory] = useState(FilterCategory.ALL)

    return <Box className={"flex flex-col gap-y-5"}>
        <HPaddedView>
            <Box className={"mt-5 border-[1px] border-typography-100/50 p-1 rounded-lg flex flex-row"}>
                <SelectorPill text={"All"}
                              isSelected={filterCategory === FilterCategory.ALL}
                              onPress={() => setFilterCategory(FilterCategory.ALL)}
                />
                <SelectorPill text={"Gems"}
                              isSelected={filterCategory === FilterCategory.GEMS}
                              onPress={() => setFilterCategory(FilterCategory.GEMS)}
                />
                <SelectorPill text={"Jewellery"}
                              isSelected={filterCategory === FilterCategory.JEWELLERY}
                              onPress={() => setFilterCategory(FilterCategory.JEWELLERY)}
                />
            </Box>
        </HPaddedView>
        <PriceFilter/>
        {filterCategory === FilterCategory.GEMS && <>
            <GemTypeFilter items={[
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
            ]}/>
            <GemWeightFilter items={[
                "Less than 1 Carat",
                "1 to 2 Carats",
                "2 to 5 Carats",
                "5 to 10 Carats",
                "More than 10 Carats",
            ]}/>
            <GemCutFilter items={[
                "Round",
                "Oval",
                "Square",
                "Hexagon",
                "Octagon",
                "Diamond",
                "Pentagonal",
                "Hexagonal",
            ]}/>
            <GemTreatmentFilter items={[
                "Natural (Untreated)",
                "Heat Treated",
                "Oiled",
                "Fracture Filled",
                "Synthetic"
            ]}/>
            <GemQualityFilter items={[
                "Medium",
                "High",
                "Commercial"
            ]}/>
            <GemShapeFilter items={[
                "Rough",
                "Faceted",
                "Cabochon",
                "Beads"
            ]}/>
            <GemColorFilter items={[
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
            ]}/>
            <GemClarityFilter items={[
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
            ]}/>
            <GemCertificationFilter items={[
                "GIA Certified",
                "IGI Certified",
                "AGS Certified",
                "HRD Certified"
            ]}/>
            <GemCountryFilter items={[
                "Sri Lanka",
                "Other"
            ]}/>
        </>}
        {filterCategory === FilterCategory.JEWELLERY && <>
            <JewelleryCategoryFilter items={[
                "Rings",
                "Necklaces",
                "Bracelets",
                "Earrings",
                "Pendants",
                "Brooches"
            ]}/>
            <JewellerySizeFilter items={[
                "US",
                "UK",
                "EU"
            ]}/>
            <JewelleryMaterialFilter items={[
                "Gold",
                "Silver",
                "Platinum"
            ]}/>
            <JewelleryMaterialQualityFilter items={[
                "24k",
                "22k",
                "18k",
                "14k"
            ]}/>
            <GemTypeFilter items={[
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
            ]}/>
            <GemCutFilter items={[
                "Round",
                "Oval",
                "Square",
                "Pentagon",
                "Hexagon",
                "Octagon",
                "Diamond",
                "Pentagonal",
                "Hexagonal",
            ]}/>
            <GemWeightFilter items={[
                "Less than 1 Carat",
                "1 to 2 Carats",
                "2 to 5 Carats",
                "5 to 10 Carats",
                "More than 10 Carats",
            ]}/>
            <GemClarityFilter items={[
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
            ]}/>
            <JewelleryOccasionFilter items={[
                "Engagement",
                "Wedding",
                "Anniversary"
            ]}/>
        </>}
    </Box>
}