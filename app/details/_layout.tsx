import {Stack} from "expo-router/stack";

export default function DetailsLayout() {
  return(
    <Stack>
      <Stack.Screen name="(tabs)" options={{headerShown: false}} />

      <Stack.Screen name="details/[id]" options={{title: "Game Details",
        headerBackTitle: "Back"}} />
    </Stack>
  );
}