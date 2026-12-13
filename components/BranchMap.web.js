import React from "react";
import { View, Text } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { ui, plum } from "./BankUI";
import Landscape from "./Landscape";

export default function BranchMap({ initialRegion }) {
  return (
    <View style={[ui.center, { height: 220 }]}>
      <Landscape scene="dawn" />
      <View style={[ui.center, ui.box, { paddingVertical: 12, gap: 6 }]}>
        <Feather name="map-pin" size={23} color={plum} />
        <Text style={ui.name}>
          {initialRegion.latitude}°, {initialRegion.longitude}°
        </Text>
        <Text style={ui.muted}>Interactive map on Android and iOS</Text>
      </View>
    </View>
  );
}
export const Marker = () => null;
