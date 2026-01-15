import React from "react";
import { Pressable, Text, View } from "react-native";
import "../../global.css";
const index = () => {
  return (
    <View className="flex-1 bg-[#0f172a]  items-center justify-center px-5">
      {/* title */}
      <Text className="text-white text-[26px] font-extrabold mb-6 animate-pulse">
        NativeWind UI Created by Me
      </Text>

      {/* card */}
      <View className="w-full bg-white rounded-3xl p-5 shadow-2xl">
        {/* Profile Row */}

        <View className="flex-row items-center mb-4">
          <View className="h-[60px] w-[60px] bg-blue-600 rounded-full items-center justify-center mr-4 animate-bounce">
            <Text className="text-white font-bold text-[20px]">MY</Text>
          </View>
          <View>
            <Text className="text-[18px] font-bold text-gray-900">
              MANJEET KUMAR YADAV
            </Text>
            <Text className="text-gray-500">React Native Developer </Text>
          </View>
        </View>

        {/* Description */}
        <Text className="text-gray-700 text-[14px] leading-6 mb-5">
          This is a modern NativeWind screen .. and in this card UI, animation
          and Button interaction also use. This screen is so helpfull for you to
          develop a new level of design or create.
        </Text>

        {/* Button */}

        <Pressable
          className="bg-blue-600 py-3 rounded-xl active:scale-95"
          onPress={() => console.log("Button Pressed")}
        >
          <Text className="text-white text-center font-bold text-[16px]">
            Go To My Vlog
          </Text>
        </Pressable>

        {/* footer */}

        <Text className="text-gray-400 text-[12px] mt-6">
          Built with ❤️ using NativeWind
        </Text>
      </View>
    </View>
  );
};

export default index;
