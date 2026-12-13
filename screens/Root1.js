import React, { useState } from "react";
import { Text, View } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, Primary, Notice } from "../components/AuthUI";
import { Tap, ui, plum } from "../components/BankUI";

const terms = [
  ["Terms of service", "This app runs offline and does not open a bank account."],
  ["Privacy", "Use test details only. Signing out clears your session."],
  ["Banking services", "All balances, payments and receipts are simulated."],
];

export default function Root1() {
  const { history, goToScreen, goToPrevious } = usePagerNavigation();
  const settings = history.includes("AppPreferences");
  const [checks, setChecks] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const ready = checks.length === terms.length;
  return (
    <AuthPage
      scene="dawn"
      title="Account"
      accent="terms."
      heading="Before you continue"
      step={settings ? null : 5}
      total={6}
      detail={
        settings
          ? "How your offline session works."
          : "Review each item to continue. No real account will be opened."
      }
    >
      {terms.map(([label, body], index) => {
        const checked = checks.includes(index);
        const content = (
          <>
            {!settings && (
              <Feather name={checked ? "check-square" : "square"} color={plum} size={22} />
            )}
            <View style={[ui.flex, { gap: 5 }]}>
              <Text style={ui.name}>{label}</Text>
              <Text style={ui.muted}>{body}</Text>
            </View>
          </>
        );
        const style = [
          ui.box,
          ui.row,
          { paddingVertical: 16 },
          checked && { borderColor: plum, backgroundColor: "#e7e6fb" },
        ];
        return settings ? (
          <View key={label} style={style}>
            {content}
          </View>
        ) : (
          <Tap
            key={label}
            style={style}
            accessibilityRole="checkbox"
            accessibilityState={{ checked }}
            label={label + " · " + body}
            onPress={() =>
              setChecks(checked ? checks.filter((item) => item !== index) : [...checks, index])
            }
          >
            {content}
          </Tap>
        );
      })}
      {submitted && !ready && <Notice>Check all three items to continue.</Notice>}
      <Primary
        label={settings ? "Done" : "Continue"}
        onPress={() =>
          settings
            ? goToPrevious()
            : ready
              ? goToScreen("IdentityConfirmation")
              : setSubmitted(true)
        }
      />
    </AuthPage>
  );
}
