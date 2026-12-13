import React, { useState } from "react";
import { Text, View } from "react-native";
import { Page, ui, CTA } from "../components/BankUI";
import { Group, Row, Highlight } from "../components/SettingsUI";
import { PasswordForm, Field, Notice, Link } from "../components/AuthUI";
import { useAccount } from "../contexts/AccountContext";

export default function SecuritySettings() {
  const { settings, update } = useAccount();
  const [panel, setPanel] = useState("");
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  function change(next, message = "") {
    setPanel(next);
    setNotice(message);
    setPin("");
    setConfirm("");
    setError(false);
  }
  if (panel)
    return (
      <Page
        scrollKey={panel} title={panel}
        action={
          <Link
            label="Cancel"
            onPress={() => change("")}
            style={{ backgroundColor: "white", borderRadius: 18, paddingHorizontal: 10 }}
          />
        }
      >
        <Highlight
          icon="lock"
          title="Local check"
          detail="Use test details. No credentials will be changed or saved."
        />
        {panel === "Change password" ? (
          <PasswordForm onDone={() => change("", "Password check complete.")} />
        ) : (
          <>
            <Field
              icon="key"
              label="New PIN"
              value={pin}
              onChangeText={(v) => setPin(v.replace(/\D/g, "").slice(0, 4))}
              keyboardType="number-pad"
              secureTextEntry
              placeholder="4 digits"
            />
            <Field
              icon="lock"
              label="Confirm PIN"
              value={confirm}
              onChangeText={(v) => setConfirm(v.replace(/\D/g, "").slice(0, 4))}
              keyboardType="number-pad"
              secureTextEntry
              placeholder="Repeat PIN"
            />
            {error && <Notice>Enter four matching digits in both fields.</Notice>}
            <CTA
              label="Check PIN"
              onPress={() =>
                pin.length === 4 && pin === confirm
                  ? change("", "PIN check complete.")
                  : setError(true)
              }
            />
          </>
        )}
      </Page>
    );
  return (
    <Page title="Security" overlap={48}>
      <Highlight
        icon="shield"
        title="Account access"
        detail="These controls simulate security settings for this session."
      />
      {!!notice && (
        <Text accessibilityLiveRegion="polite" style={ui.link}>
          {notice}
        </Text>
      )}
      <Group title="Password and PIN">
        <Row title="Change password" icon="lock" onPress={() => change("Change password")} />
        <Row
          title="Change PIN"
          detail="Four-digit transaction PIN"
          icon="key"
          tone={1}
          onPress={() => change("Change PIN")}
        />
      </Group>
      <Group title="Sign-in options">
        <Row
          title="Biometric sign-in"
          detail="Fingerprint or face recognition"
          icon="aperture"
          setting="biometric"
          tone={3}
        />
        <Row title="Two-factor authentication" icon="shield" setting="twoFactor" tone={2} />
        <Row
          title="Login alerts"
          detail="Sign-ins on new devices"
          icon="mail"
          setting="loginAlerts"
          tone={4}
        />
      </Group>
      <Group title="Example devices">
        <Row icon="smartphone" title="iPhone 15 Pro" detail="Current device" />
        {settings.secondDevice && (
          <Row
            icon="smartphone"
            title="Samsung Galaxy S24"
            detail="Remove from this session"
            tone={3}
            onPress={() => update("secondDevice", false)}
          />
        )}
      </Group>
      {!settings.secondDevice && (
        <Link label="Restore device" onPress={() => update("secondDevice", true)} />
      )}
    </Page>
  );
}
