import {Pressable,  Text, View} from "react-native";

type GameCardProps = {
  title: string;
  genre: string;
  platform: string;
  rating: number;
};

export default function GameCard({
    title,
    genre,
    platform,
    rating,
    onPress,
}: GameCardProps & { onPress: () => void }) {
    return (
        <Pressable onPress={onPress}>
            <View style={{ padding: 10, margin: 10, backgroundColor: "#2e2e2e", borderRadius: 8 ,elevation: 2}}>
                <Text style={{fontSize: 20, fontWeight: "bold"}}>{title}</Text>
                <Text style={{fontSize: 16, color: "lightgray"}}>{genre}</Text>
                <Text style={{fontSize: 16, color: "lightgray"}}>{platform}</Text>
                <Text style={{fontSize: 16, color: "lightgray"}}>Rating: {rating}</Text>
            </View>
        </Pressable>
    );
}