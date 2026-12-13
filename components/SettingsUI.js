import React from "react";
import { View, Text, Switch } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";
import { ui, plum, Tap, muted } from "./BankUI";
import { useAccount } from "../contexts/AccountContext";

const tones = [
  ["#eceaff", plum],
  ["#f9efdf", "#994e10"],
  ["#d9f6ef", "#10725e"],
  ["#e2ecff", "#365ca4"],
  ["#edeaff", "#5340ab"],
];
export function Badge({ icon, tone = 0 }) {
  const [backgroundColor, color] = tones[tone % tones.length];
  return (
    <View style={[ui.center, { backgroundColor, width: 39, height: 39, borderRadius: 14 }]}>
      <Feather name={icon} size={19} color={color} />
    </View>
  );
}

export function Highlight({ icon, title, detail, children }) {
  return (
    <LinearGradient
      colors={["#ffffff", "#f0efff", "#e7ebff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[ui.box, ui.row, { paddingVertical: 19 }]}
    >
      {children || (
        <View
          style={[ui.center, { width: 52, height: 52, borderRadius: 19, backgroundColor: "white" }]}
        >
          <Feather name={icon} color={plum} size={25} />
        </View>
      )}
      <View style={[ui.flex, { gap: 5 }]}>
        <Text style={ui.heading}>{title}</Text>
        <Text style={ui.muted}>{detail}</Text>
      </View>
    </LinearGradient>
  );
}

export function Group({ title, children }) {
  const rows = React.Children.toArray(children);
  return (
    <View style={{ gap: 10 }}>
      {title && <Text style={ui.heading}>{title}</Text>}
      <View style={ui.box}>
        {rows.map((row, i) => (
          <View key={row.key ?? i} style={i < rows.length - 1 && ui.line}>
            {row}
          </View>
        ))}
      </View>
    </View>
  );
}

export function Row({ icon, title, detail, tone, setting, value, onChange, onPress, expanded }) {
  const { settings, update } = useAccount();
  const toggle = setting || onChange;
  const Container = onPress ? Tap : View;
  return (
    <Container
      style={[ui.row, { minHeight: 66, paddingVertical: 12, gap: 10 }]}
      onPress={onPress}
      label={onPress ? title : undefined}
    >
      <Badge icon={icon} tone={tone} />
      <View style={[ui.flex, { gap: 3 }]}>
        <Text style={ui.name}>{title}</Text>
        {!!detail && <Text style={ui.muted}>{detail}</Text>}
      </View>
      {toggle ? (
        <Switch
          accessibilityLabel={title}
          trackColor={{ false: "#d7dae7", true: "#6153bc" }}
          thumbColor="white"
          value={setting ? settings[setting] : value}
          onValueChange={onChange || ((next) => update(setting, next))}
        />
      ) : (
        !!onPress && (
          <Feather name={expanded ? "chevron-up" : "chevron-right"} size={18} color={muted} />
        )
      )}
    </Container>
  );
}
