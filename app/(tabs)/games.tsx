import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
} from "react-native";

import {
  useEffect,
  useState,
} from "react";

import { router } from "expo-router";

import GameCard from "../../components/GameCard";
import SearchBar from "../../components/SearchBar";

import { getGames } from "../../data/api";
import type { Game } from "../../data/Game";

export default function GamesScreen() {
  const [games, setGames] = useState<Game[]>([]);
  const [filteredGames, setFilteredGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

    useEffect(() => {
    loadGames();
  }, []);

  async function loadGames() {
    const data = await getGames();
    setGames(data);
    setFilteredGames(data);
    setLoading(false);
  }

    function handleSearch(text: string) {
    setSearch(text);

    const filtered = games.filter((game) =>
      game.title.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredGames(filtered);
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

    return (
    <View style={{ flex: 1 }}>
      <SearchBar value={search} onChange={handleSearch} />

      <Text
        style={{
          fontSize: 24,
            fontWeight: "bold",
            margin: 20,
        }}
      >
        Found {filteredGames.length} games
      </Text>

        <FlatList
        data={filteredGames}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (<GameCard game={item}title={item.title} 
            genre={item.genre}
            platform={item.platform}
            rating={item.rating}
            onPress={() => router.push(`/details/${item.id}`)} />)}
      />
    </View>
  );
}