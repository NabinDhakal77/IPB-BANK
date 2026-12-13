import React, { useState } from "react";
import { View, Text } from "react-native";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, Field, Link, Primary } from "../components/AuthUI";
import { ui } from "../components/BankUI";

export default function Root() {
  const { goToScreen } = usePagerNavigation();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const enter = () => goToScreen("DashBoard");
  function submit() {
    if (id.trim() && password.trim()) enter();
    else setSubmitted(true);
  }
  return (
    <AuthPage
      title="Welcome"
      accent="back."
      heading="Sign in"
      detail="Offline session. Use test credentials only."
    >
      <Field
        label="Student or staff ID"
        icon="user"
        placeholder="Enter your ID"
        value={id}
        onChangeText={setId}
        error={submitted && !id.trim() ? "Enter an ID." : null}
      />
      <View style={{ gap: 3 }}>
        <Field
          label="Password"
          secret
          icon="lock"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={submit}
          returnKeyType="go"
          error={submitted && !password.trim() ? "Enter a password." : null}
        />
        <Link
          label="Forgot password?"
          style={{ alignSelf: "flex-end" }}
          onPress={() => {
            setPassword("");
            setSubmitted(false);
            goToScreen("ForgotPassword");
          }}
        />
      </View>
      <Primary label="Sign in" onPress={submit} />

      <View style={[ui.row, ui.center, { gap: 6, flexWrap: "wrap" }]}>
        <Text style={ui.muted}>New to IPB Bank?</Text>
        <Link label="Create account" onPress={() => goToScreen("JoinUS")} />
      </View>
    </AuthPage>
  );
}
