import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from "react-native";

import Header from "../../components/header";
import { getNews } from "../../data/newsApi";

export default function HomeScreen() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  async function loadNews() {
    const data = await getNews();

    setNews(data);
    setLoading(false);
  }

  return (
    <ScrollView>
      <Header title="Game Explorer" />

      <View style={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 20,
            marginBottom: 5,
          }}
        >
          Welcome 👋
        </Text>

        <Text
          style={{
            color: "gray",
            marginBottom: 25,
          }}
        >
          Browse your favorite games.
        </Text>

        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          Featured Games
        </Text>

        <View
          style={{
            backgroundColor: "white",
            padding: 15,
            borderRadius: 12,
            marginBottom: 10,
          }}
        >
          <Text>🎮 GTA V</Text>
        </View>

        <View
          style={{
            backgroundColor: "white",
            padding: 15,
            borderRadius: 12,
            marginBottom: 10,
          }}
        >
          <Text>🎮 CS2</Text>
        </View>

        <View
          style={{
            backgroundColor: "white",
            padding: 15,
            borderRadius: 12,
            marginBottom: 25,
          }}
        >
          <Text>🎮 Red Dead Redemption 2</Text>
        </View>

        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          Latest Gaming News
        </Text>

        {loading ? (
          <ActivityIndicator />
        ) : (
          news.map((item) => (
            <View
              key={item.id}
              style={{
                backgroundColor: "white",
                padding: 15,
                borderRadius: 12,
                marginBottom: 10,
              }}
            >
              <Text>
                📰 {item.title}
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}