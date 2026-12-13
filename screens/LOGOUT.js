import React, { useState } from "react";
import { View, Text, Platform } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import * as ImagePicker from "expo-image-picker";
import { usePagerNavigation } from "../contexts/PagerContext";
import { useAccount } from "../contexts/AccountContext";
import { Avatar, BottomBar, CTA, Page, Tap, ui, plum, muted } from "../components/BankUI";
import { Badge } from "../components/SettingsUI";
import AccountSheet from "../components/AccountSheet";

const menu = [
  ["Personal information", "user", "PersonalInfo"],
  ["Security", "lock", "SecuritySettings"],
  ["Notifications", "bell", "NotificationSettings"],
  ["Card settings", "credit-card", "CardSettings"],
  ["App preferences", "sliders", "AppPreferences"],
  ["Help & support", "help-circle", "Help"],
  ["Branch map", "map-pin", "FindBranchMap"],
];

export default function Profile() {
  const { goToScreen } = usePagerNavigation();
  const { setPhoto, displayName } = useAccount();
  const [help, setHelp] = useState(false);
  const [error, setError] = useState("");
  async function pickImage() {
    setError("");
    try {
      if (
        Platform.OS !== "web" &&
        !(await ImagePicker.requestMediaLibraryPermissionsAsync()).granted
      ) {
        setError("Allow photo access to choose a profile picture.");
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled && result.assets[0]) setPhoto(result.assets[0].uri);
    } catch {
      setError("Could not open this photo. Try a different one.");
    }
  }
  return (
    <Page overlap={65} title="Profile" footer={<BottomBar profile />}>
      <View
        style={[ui.center, ui.box, { gap: 7, paddingVertical: 18, backgroundColor: "#ffffff" }]}
      >
        <Tap label="Change profile picture" onPress={pickImage}>
          <Avatar size={88} />
          <View
            style={[
              ui.center,
              {
                position: "absolute",
                bottom: 0,
                right: -2,
                width: 31,
                height: 31,
                borderRadius: 17,
                backgroundColor: plum,
                borderWidth: 2,
                borderColor: "white",
              },
            ]}
          >
            <Feather name="camera" size={15} color="white" />
          </View>
        </Tap>
        <Text style={ui.heading}>{displayName}</Text>
        <Text style={ui.muted}>Student account</Text>
        {!!error && <Text style={ui.copy}>{error}</Text>}
      </View>
      <View style={ui.box}>
        {menu.map(([label, icon, route], i) => (
          <Tap
            key={label}
            style={[ui.row, { minHeight: 57 }, i < menu.length - 1 && ui.line]}
            onPress={() => (route === "Help" ? setHelp(true) : goToScreen(route))}
          >
            <Badge icon={icon} tone={i} />
            <Text style={[ui.name, ui.flex]}>{label}</Text>
            <Feather name="chevron-right" color={muted} size={17} />
          </Tap>
        ))}
      </View>
      <CTA label="Sign out" secondary onPress={() => goToScreen("Welcome")} />
      <Text style={[ui.muted, { textAlign: "center" }]}>Signing out clears this session.</Text>
      {help && <AccountSheet panel="Help" close={() => setHelp(false)} />}
    </Page>
  );
}
