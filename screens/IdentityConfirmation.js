import React from "react";
import { View, Text } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, Primary, Link } from "../components/AuthUI";
import { ui, plum } from "../components/BankUI";

const tips = [
  ["sun", "Find a well-lit spot."],
  ["smartphone", "Hold your phone at eye level."],
  ["smile", "Centre your face in the frame."],
];

export default function IdentityConfirmation() {
  const { goToScreen } = usePagerNavigation();
  return (
    <AuthPage
      scene="dawn"
      title="Almost"
      accent="there."
      heading="Camera preview"
      step={6}
      total={6}
      detail="Camera preview is optional. No photo is saved and no identity check is performed."
    >
      <View style={[ui.box, { paddingVertical: 20, gap: 18 }]}>
        <View
          style={[
            ui.center,
            {
              backgroundColor: "#e7e6fb",
              borderRadius: 36,
              width: 72,
              height: 72,
              alignSelf: "center",
            },
          ]}
        >
          <Feather name="camera" size={32} color={plum} />
        </View>
        {tips.map(([icon, text]) => (
          <View key={icon} style={ui.row}>
            <Feather name={icon} color={plum} size={19} />
            <Text style={[ui.copy, ui.flex]}>{text}</Text>
          </View>
        ))}
      </View>
      <Primary label="Continue to dashboard" onPress={() => goToScreen("DashBoard")} />
      <Link
        label="Try camera preview"
        icon="camera"
        onPress={() => goToScreen("Identity2Confirmation")}
      />
    </AuthPage>
  );
}
