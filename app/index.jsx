import { View, Text } from "react-native";
import React from "react";
import { Link, Stack } from "expo-router";

const Home = () => {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1 justify-center items-center">
        <Text className="text-cyan-600 text-3xl">Index</Text>
        <Link href="/about" className="text-blue-500 text-lg mt-4">
          Go to About
        </Link>
      </View>
    </>
  );
};

export default Home;
