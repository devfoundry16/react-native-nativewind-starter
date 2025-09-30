import { Link } from "expo-router";
import { View, Text } from "react-native";
export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text className="text-lg font-bold my-10">Welcome to Casa Madridista!</Text>
      <Link href="/properties/1">Go to Property 1</Link>
      <Link href="/properties/2">Go to Property 2</Link>
      <Link href="/profile">Profile</Link>
      <Link href="/explore">Explore</Link>
      <Link href="/sign-in">Sign In</Link>
    </View>
  );
}