import React from "react";
import { View, Image, Text, StyleSheet, useWindowDimensions } from "react-native";
import { Brand, PrivacyButton, Tap, ui, bold, regular } from "./BankUI";
import Landscape from "./Landscape";
import { useAccount } from "../contexts/AccountContext";
import Feather from "@expo/vector-icons/Feather";

export default function AccountCard({ details }) {
  const { ledger, money, card } = useAccount();
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const amount = money(ledger.balance);
  const fontSize = Math.min(compact ? 30 : 37, Math.floor(((width - 76) * 1.13) / amount.length));
  return (
    <View style={s.shadow}>
      <View
        style={[
          s.card,
          compact && { paddingHorizontal: 15, paddingTop: 12, paddingBottom: 4 },
          { minHeight: Math.max(168, Math.min(260, (width - 40) * 0.58)) },
        ]}
      >
        <Landscape scene="card" />
        <View style={ui.spread}>
          <Brand />
        </View>
        <View>
          <View style={[ui.row, { gap: 2 }]}>
            <Text style={s.caption}>Available balance</Text>
            <PrivacyButton light />
          </View>
          <Text numberOfLines={1} adjustsFontSizeToFit style={[s.balance, { fontSize }]}>
            {amount}
          </Text>
        </View>
        <Tap
          onPress={details}
          label="Account details"
          style={[ui.row, { minHeight: 44, marginTop: compact ? 0 : 10 }]}
        >
          <Image
            source={require("../assets/chip.png")}
            style={{ width: 30, height: 23 }}
            resizeMode="contain"
          />
          <Text style={[s.caption, ui.flex, { letterSpacing: 1.6 }]}>•••• {card.ending}</Text>
          <Text style={s.caption}>Student</Text>
          <Feather name="chevron-right" color="white" size={17} />
        </Tap>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  shadow: {
    shadowColor: "#302969",
    shadowOpacity: 0.15,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 7 },
    elevation: 6,
    borderRadius: 20,
    backgroundColor: "#423885",
  },
  card: {
    paddingHorizontal: 19,
    paddingTop: 17,
    paddingBottom: 8,
    justifyContent: "space-between",
    borderRadius: 20,
    overflow: "hidden",
  },
  caption: { fontFamily: regular, color: "white", fontSize: 14 },
  balance: {
    fontSize: 37,
    color: "white",
    fontFamily: bold,
    letterSpacing: -1.3,
    width: "72%",
    marginTop: -4,
  },
});
