import {Box} from "@/components/ui/box";
import {Image} from "@/components/ui/image";
import {Heading} from "@/components/ui/heading";
import {Button} from "@/components/ui/button";
import {Text} from "@/components/ui/text";
import {Star} from "lucide-react-native";
import {useState} from "react";
import {Pressable} from "react-native";
import {Progress, ProgressFilledTrack} from "@/components/ui/progress"

function Stat(props: {
    heading: string,
    value: string,
}) {
    return <Box className={"flex flex-col"}>
        <Heading className={"font-bold text-typography-800 text-2xl text-center my-0"}>
            {props.value}
        </Heading>
        <Text className={"text-typography-700 text-center my-0"}>
            {props.heading}
        </Text>
    </Box>
}

function RatingWidget(props: {
    rating: number,
    onRateUpdate: (rating: number) => void,
}) {
    return <Box className={"flex flex-row gap-x-2 justify-center w-full"}>
        {
            [0, 1, 2, 3, 4].map((i) => (
                <Pressable key={i} onPress={() => {
                    if (props.rating === i + 1) {
                        props.onRateUpdate(0)
                    } else {
                        props.onRateUpdate(i + 1)
                    }
                }}>
                    <Star
                        size={"40"}
                        stroke={(props.rating - 1) >= i ? "#FFE500" : "#DEDEDE"}
                        fill={(props.rating - 1) >= i ? "#FFE500" : "#DEDEDE"}
                    />
                </Pressable>
            ))
        }
    </Box>
}

export default function ProductPageStoreCard(
    props: {
        name: string,
        logoURL: string,
        isFollowed: boolean,
        onFollowUnfollow: () => void,
        rating: number,
        productsSold: number,
        numberOfReviews: number,
        reviewsDistribution: number[]
    }
) {

    const [userRating, setUserRating] = useState(0);
    const [isFollowing, setIsFollowing] = useState(props.isFollowed);

    return <Box className={"flex flex-col gap-y-5"}>
        <Box className={"flex flex-row gap-x-3"}>
            <Image className={"rounded-full h-10 w-10 my-auto"} source={{
                uri: props.logoURL
            }}/>
            <Heading className={"mr-auto my-auto"}>
                {props.name}
            </Heading>
            <Button
                onPress={() => setIsFollowing(!isFollowing)}
                className={`my-auto rounded-full ${isFollowing ? "bg-transparent border-2 border-secondary-500" : "bg-secondary-500"}`}>
                <Text className={`${isFollowing ? "text-secondary-500" : "text-white"} font-bold`}>
                    {isFollowing ? "Following" : "Follow"}
                </Text>
            </Button>
        </Box>
        <Box className={"rounded-lg bg-primary-100/50 py-5 flex flex-row"}>
            <Box className={"w-1/3 justify-center"}>
                <Stat heading={"Store Rating"} value={"" + props.rating}/>
            </Box>
            <Box className={"w-1/3 justify-center"}>
                <Stat heading={"Products Sold"} value={"" + props.productsSold}/>
            </Box>
            <Box className={"w-1/3 justify-center"}>
                <Stat heading={"Store Rating"} value={"" + props.rating}/>
            </Box>
        </Box>
        <Box className={"flex flex-col gap-y-3"}>
            <RatingWidget rating={userRating} onRateUpdate={setUserRating}/>
            {userRating > 0 && <Text className={"text-typography-800 text-center"}>
                Your rating:&nbsp;
                {userRating === 1 && "Very Bad"}
                {userRating === 2 && "Bad"}
                {userRating === 3 && "Average"}
                {userRating === 4 && "Good"}
                {userRating === 5 && "Excellent"}
            </Text>}
            {userRating === 0 && <Text className={"text-typography-700 text-center"}>
                Rate the Store
            </Text>}
        </Box>
        <Box className={"flex flex-row gap-x-5 w-full"}>
            <Box className={"flex flex-col gap-y-3 py-5 px-3 rounded-lg bg-primary-100/50"}>
                <Heading className={"font-bold text-typography-800 text-3xl text-center my-0"}>
                    {props.rating}
                </Heading>
                <Box className={"flex flex-row gap-x-1"}>
                    {
                        [0, 1, 2, 3, 4].map((i) => (
                            <Star
                                key={i}
                                size={"14"}
                                stroke={(props.rating - 1) >= i ? "#FFE500" : "#DEDEDE"}
                                fill={(props.rating - 1) >= i ? "#FFE500" : "#DEDEDE"}
                            />
                        ))
                    }
                </Box>
                <Text className={"text-typography-700 text-center my-0"}>
                    {props.numberOfReviews} Reviews
                </Text>
            </Box>
            <Box className={"flex flex-col-reverse justify-between w-full flex-1"}>
                {props.reviewsDistribution.map((i, index) => (
                    <Box key={index} className={"flex flex-row gap-x-3"}>
                        <Text className={"text-typography-700 text-lg"}>
                            {index + 1}
                        </Text>
                        <Box className={"flex-1 w-full my-auto"}>
                            <Progress value={i} size="md" orientation="horizontal">
                                <ProgressFilledTrack className={"bg-[#FFE500]"}/>
                            </Progress>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Box>
    </Box>
}