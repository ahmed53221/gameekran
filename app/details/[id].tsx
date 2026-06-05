import {
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { games } from "../../data/games";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();

  const game = games.find(
    (g) => g.id === Number(id)
  );

  if (!game) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Game not found</Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
      }}
    >
      <Image
        source={{ uri: game.image }}
        style={{
          width: "100%",
          height: 250,
          borderRadius: 15,
          marginBottom: 20,
        }}
      />

      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 15,
        }}
      >
        {game.title}
      </Text>

      <Text
        style={{
          fontSize: 20,
          marginBottom: 8,
        }}
      >
        Genre: {game.genre}
      </Text>

      <Text
        style={{
          fontSize: 20,
          marginBottom: 8,
        }}
      >
        Platform: {game.platform}
      </Text>

      <Text
        style={{
          fontSize: 20,
          marginBottom: 20,
        }}
      >
        Rating: ⭐ {game.rating}
      </Text>

      <Text
        style={{
          fontSize: 18,
          lineHeight: 28,
        }}
      >
        {game.description}
      </Text>

      <Pressable
        style={{
          backgroundColor: "#007AFF",
          padding: 15,
          borderRadius: 12,
          marginTop: 30,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Add To Favorites
        </Text>
      </Pressable>
    </View>
  );
}