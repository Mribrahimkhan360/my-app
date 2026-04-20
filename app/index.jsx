import { View, Text, Pressable } from "react-native";
import React from "react";
import { Link, Stack } from "expo-router";

const Home = () => {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1 justify-center items-center">
        <Text className="text-cyan-600 text-3xl">Index</Text>
        <Link href="/about" className="text-blue-500 text-lg mt-4" asChild>
         <Pressable className="px-4 py-2 bg-blue-500 rounded">
            <Text className="text-white">Go to About</Text>
          </Pressable>
        </Link>
      </View>
    </>
  );
};

export default Home;
