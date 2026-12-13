import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePagerNavigation } from "../contexts/PagerContext";
import { useAccount } from "../contexts/AccountContext";

export const ink = "#1b2038";
export const plum = "#5545b6";
export const green = "#097458";
export const muted = "#60677e";
export const mist = "#f4f5fb";
export const grape = "#5145aa";
export const gold = "#f6d69f";
export const violetGradient = ["#5145aa", "#6757c3", "#7866c7"];
export const bold = "Inter-Bold";
export const regular = "Inter-Regular";

export function Tap({ style, children, label, disabled, ...props }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      style={({ pressed }) => [style, { opacity: disabled ? 0.45 : pressed ? 0.62 : 1 }]}
      {...props}
    >
      {children}
    </Pressable>
  );
}

export function IconButton({ icon, label, color = ink, onPress, style, children }) {
  return (
    <Tap label={label} onPress={onPress} style={[ui.center, ui.icon, style]}>
      <Feather name={icon} color={color} size={21} />
      {children}
    </Tap>
  );
}

export function CTA({ label, onPress, disabled, secondary }) {
  return (
    <Tap
      disabled={disabled}
      onPress={onPress}
      style={[ui.cta, ui.center, secondary && ui.secondary]}
    >
      <Text style={[ui.name, { color: secondary ? plum : "white" }]}>{label}</Text>
    </Tap>
  );
}

export function Avatar({ size = 46 }) {
  const { photo } = useAccount();
  return (
    <Image
      style={{ height: size, width: size, borderRadius: size / 2, backgroundColor: "#f8e4ef" }}
      source={photo ? { uri: photo } : require("../assets/Container.png")}
    />
  );
}

export function PrivacyButton({ light }) {
  const { hidden, setHidden } = useAccount();
  return (
    <IconButton
      label={hidden ? "Show amounts" : "Hide amounts"}
      icon={hidden ? "eye-off" : "eye"}
      color={light ? "white" : ink}
      onPress={() => setHidden(!hidden)}
    />
  );
}

export function Page({
  title,
  children,
  action,
  footer,
  back = true,
  scrollKey,
  header,
  overlap = 26,
}) {
  const { top, bottom } = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  const { goToPrevious } = usePagerNavigation();
  const { settings } = useAccount();
  const compact = height < 740 || width < 360;

  return (
    <View style={[ui.flex, { paddingTop: top, backgroundColor: grape }]}>
      <ScrollView
        key={scrollKey}
        style={ui.page}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <LinearGradient
          colors={settings.deepPurple ? ["#302b67", "#423785", "#5944a4"] : violetGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingBottom: overlap + 6,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
          }}
        >
          <View
            style={[
              ui.width,
              ui.row,
              { paddingHorizontal: compact ? 15 : 20, paddingTop: compact ? 12 : 18 },
            ]}
          >
            {header || (
              <>
                {back && (
                  <IconButton
                    icon="arrow-left"
                    label="Back"
                    style={ui.glass}
                    color="white"
                    onPress={goToPrevious}
                  />
                )}
                <Text
                  accessibilityRole="header"
                  style={[ui.title, ui.flex, { color: "white", paddingVertical: 8 }]}
                >
                  {title}
                </Text>
                {action}
              </>
            )}
          </View>
        </LinearGradient>
        <View
          style={[
            ui.body,
            compact && { padding: 15, gap: 12 },
            { marginTop: -overlap, paddingBottom: footer ? 24 : bottom + 24 },
          ]}
        >
          {children}
        </View>
      </ScrollView>
      {footer}
    </View>
  );
}

const tabs = [
  ["Home", "home"],
  ["Activity", "list"],
  ["Insights", "pie-chart"],
  ["Profile", "user"],
];
export function BottomBar({ profile = false }) {
  const { bottom } = useSafeAreaInsets();
  const { tab, setTab, settings } = useAccount();
  const { goToScreen } = usePagerNavigation();
  return (
    <View
      style={[
        ui.nav,
        settings.deepPurple && { backgroundColor: "#302b67" },
        { paddingBottom: Math.max(bottom, 8) },
      ]}
    >
      <View style={[ui.row, ui.width]}>
        {tabs.map(([name, icon]) => {
          const active = name === (profile ? "Profile" : tab);
          const color = settings.deepPurple ? (active ? gold : "#e3dffe") : active ? plum : muted;
          return (
            <Tap
              key={name}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[ui.flex, ui.center, { gap: 3, minHeight: 52 }]}
              onPress={() => {
                if (name === "Profile") goToScreen("LOGOUT");
                else {
                  setTab(name);
                  if (profile) goToScreen("DashBoard");
                }
              }}
            >
              <View
                style={[
                  ui.center,
                  {
                    width: 48,
                    height: 30,
                    borderRadius: 18,
                    backgroundColor: active
                      ? settings.deepPurple
                        ? "#ffffff20"
                        : "#eceaff"
                      : "transparent",
                  },
                ]}
              >
                <Feather name={icon} size={20} color={color} />
              </View>
              <Text style={{ fontFamily: active ? bold : regular, fontSize: 12, color }}>
                {name}
              </Text>
            </Tap>
          );
        })}
      </View>
    </View>
  );
}

export function Brand() {
  return (
    <View style={[ui.row, { gap: 8 }]}>
      <Image
        resizeMode="contain"
        style={{ width: 34, height: 30 }}
        source={require("../assets/ipb-logo.png")}
      />
      <Text style={{ fontFamily: bold, fontSize: 19, letterSpacing: -0.6, color: "white" }}>
        IPB Bank
      </Text>
    </View>
  );
}

export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: mist },
  flex: { flex: 1 },
  width: { width: "100%", maxWidth: 550, alignSelf: "center" },
  body: { padding: 20, paddingTop: 15, gap: 18, width: "100%", maxWidth: 550, alignSelf: "center" },
  center: { alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  spread: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  title: { fontFamily: bold, color: ink, fontSize: 24, letterSpacing: -0.9 },
  heading: { fontFamily: bold, color: ink, fontSize: 19, letterSpacing: -0.55 },
  name: { fontFamily: "Inter-SemiBold", color: ink, fontSize: 15, letterSpacing: -0.25 },
  muted: { fontFamily: regular, color: muted, fontSize: 13, lineHeight: 19 },
  copy: { fontFamily: regular, color: ink, fontSize: 15, lineHeight: 23 },
  link: { fontFamily: "Inter-SemiBold", color: plum, fontSize: 14 },
  box: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e4e6f1",
    borderRadius: 18,
    paddingHorizontal: 16,
  },
  line: { borderBottomWidth: 1, borderColor: "#eceef6" },
  icon: { width: 44, height: 44 },
  round: { borderRadius: 24, backgroundColor: "white", borderWidth: 1, borderColor: "#e4e6f1" },
  glass: {
    borderRadius: 24,
    backgroundColor: "#ffffff20",
    borderWidth: 1,
    borderColor: "#ffffff45",
  },
  nav: {
    borderTopWidth: 1,
    borderColor: "#e4e6f0",
    backgroundColor: "#ffffff",
    paddingTop: 8,
    paddingHorizontal: 12,
  },
  cta: { backgroundColor: plum, borderRadius: 14, minHeight: 54, padding: 12 },
  secondary: { backgroundColor: "#eae8ff" },
  input: {
    backgroundColor: "white",
    padding: 15,
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#d7d9e8",
    borderRadius: 13,
    color: ink,
    fontSize: 16,
    fontFamily: regular,
  },
});
