import React from "react";
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import { usePagerNavigation } from "../contexts/PagerContext";
import Landscape from "../components/Landscape";
import { Brand, Tap, ui, ink, bold, regular } from "../components/BankUI";

export default function Welcome() {
  const { top, bottom } = useSafeAreaInsets();
  const { goToScreen } = usePagerNavigation();
  const { height, width } = useWindowDimensions();
  const sceneWidth = Math.min(width, 550);
  const sceneHeight = Math.min(460, Math.max(260, height * 0.47), sceneWidth * 1.1);
  return (
    <View style={s.page}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.wrap, { paddingBottom: bottom + 20 }]}>
          <View style={{ height: sceneHeight, overflow: "hidden" }}>
            <View style={[StyleSheet.absoluteFill, { left: sceneWidth - sceneHeight * 1.74 }]}>
              <Landscape cover />
            </View>
            <View style={[ui.spread, { paddingHorizontal: 24, paddingTop: top + 22 }]}>
              <Brand />
            </View>
          </View>
          <View style={s.content}>
            <Text style={[s.headline, width < 360 && { fontSize: 35, lineHeight: 39 }]}>
              Campus life,{"\n"}
              <Text style={{ color: "#f8dbac" }}>in balance.</Text>
            </Text>
            <Text style={s.copy}>
              Check your balance, send money and track your spending in one place.
            </Text>
            <Tap
              label="Sign in"
              style={[ui.row, ui.center, s.start]}
              onPress={() => goToScreen("Login")}
            >
              <Text style={[ui.name, { color: ink, fontSize: 16 }]}>Sign in</Text>
              <Feather name="arrow-right" size={20} color={ink} />
            </Tap>
            <Tap
              label="Create account"
              style={[
                ui.center,
                { minHeight: 54, borderWidth: 1, borderColor: "#ffffff88", borderRadius: 14 },
              ]}
              onPress={() => goToScreen("JoinUS")}
            >
              <Text style={[ui.name, { color: "white" }]}>Create account</Text>
            </Tap>
            <Text style={[ui.muted, { color: "#d5d4ee", textAlign: "center" }]}>
              Offline only · No real money moves
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#373470" },
  wrap: { width: "100%", maxWidth: 550, alignSelf: "center", flexGrow: 1 },
  content: {
    paddingHorizontal: 26,
    gap: 14,
    flexGrow: 1,
    justifyContent: "center",
    marginTop: -22,
  },
  headline: { fontFamily: bold, color: "white", fontSize: 42, lineHeight: 46, letterSpacing: -1.7 },
  copy: { color: "#eeeeff", fontFamily: regular, fontSize: 16, lineHeight: 24, marginBottom: 10 },
  start: { backgroundColor: "#f8dbac", borderRadius: 14, minHeight: 56 },
});
