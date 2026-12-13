import React, { useState } from "react";
import { View, Text } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { usePagerNavigation } from "../contexts/PagerContext";
import {
  AuthPage,
  VerificationInput,
  Field,
  Primary,
  Link,
  Notice,
  validEmail,
} from "../components/AuthUI";
import { ui, Tap, plum } from "../components/BankUI";

export default function JoinUS() {
  const { goToScreen } = usePagerNavigation();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [nif, setNif] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const phoneOK = /^\+?\d{9,15}$/.test(mobile.replace(/[\s()-]/g, ""));
  function next() {
    if (name.trim() && username.trim() && nif.length === 9 && phoneOK) goToScreen("JoinCode");
    else setSubmitted(true);
  }
  return (
    <AuthPage
      scene="dawn"
      title="Create an"
      accent="account."
      heading="Your details"
      step={1}
      total={6}
      detail="Use test details only. Do not enter real tax or identity information."
    >
      <Field
        icon="user"
        label="Full name"
        placeholder="Alex Silva"
        autoCapitalize="words"
        value={name}
        onChangeText={setName}
        error={submitted && !name.trim() ? "Enter a name." : null}
      />
      <Field
        icon="at-sign"
        label="IPB username"
        placeholder="alex.silva"
        value={username}
        onChangeText={setUsername}
        error={submitted && !username.trim() ? "Enter a username." : null}
      />
      <Field
        icon="hash"
        label="Tax ID (NIF)"
        placeholder="9 digits"
        value={nif}
        keyboardType="number-pad"
        onChangeText={(v) => setNif(v.replace(/\D/g, "").slice(0, 9))}
        error={submitted && nif.length !== 9 ? "Use nine digits." : null}
      />
      <Field
        icon="smartphone"
        label="Mobile number"
        placeholder="+351 000 000 000"
        value={mobile}
        keyboardType="phone-pad"
        onChangeText={setMobile}
        error={submitted && !phoneOK ? "Enter 9 to 15 digits." : null}
      />
      <Primary label="Continue" onPress={next} />
      <Link label="Already a member? Sign in" onPress={() => goToScreen("Login")} />
    </AuthPage>
  );
}

export function JoinCode() {
  const { goToScreen } = usePagerNavigation();
  return (
    <AuthPage
      scene="dawn"
      title="Verify your"
      accent="number."
      heading="Mobile verification"
      step={2}
      total={6}
      detail="Enter the local code below. No SMS was sent."
    >
      <VerificationInput onConfirm={() => goToScreen("JoinRole")} />
    </AuthPage>
  );
}

const roles = [
  ["Student", "book-open"],
  ["Professor", "briefcase"],
  ["Staff", "users"],
  ["Researcher", "search"],
];

export function JoinRole() {
  const { goToScreen } = usePagerNavigation();
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthPage
      scene="dawn"
      title="Your IPB"
      accent="profile."
      heading="Your role"
      step={3}
      total={6}
      detail="Choose your role in the IPB community."
    >
      <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
        {[roles.slice(0, 2), roles.slice(2)].map((pair, i) => (
          <View key={i} style={ui.row}>
            {pair.map(([name, icon]) => (
              <Tap
                key={name}
                onPress={() => setRole(name)}
                label={name}
                accessibilityRole="radio"
                accessibilityState={{ checked: role === name }}
                style={[
                  ui.flex,
                  ui.center,
                  ui.box,
                  { gap: 8, minHeight: 88, paddingHorizontal: 4 },
                  role === name && { backgroundColor: plum },
                ]}
              >
                <Feather
                  name={role === name ? "check-circle" : icon}
                  size={22}
                  color={role === name ? "white" : plum}
                />
                <Text style={[ui.link, role === name && { color: "white" }]}>{name}</Text>
              </Tap>
            ))}
          </View>
        ))}
      </View>
      {submitted && !role && <Notice>Choose a role.</Notice>}
      <Field
        icon="mail"
        label="Email address"
        placeholder="alex@example.com"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        error={submitted && !validEmail(email) ? "Enter a valid example email." : null}
      />
      <Primary
        label="Continue"
        onPress={() =>
          role && validEmail(email) ? goToScreen("CreateAccount") : setSubmitted(true)
        }
      />
    </AuthPage>
  );
}
