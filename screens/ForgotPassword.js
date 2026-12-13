import React, { useState } from "react";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, Field, Primary, Link, validEmail } from "../components/AuthUI";

export default function ForgotPassword() {
  const { goToScreen } = usePagerNavigation();
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  function submit() {
    if (id.trim() && validEmail(email)) goToScreen("VerificationCode");
    else setSubmitted(true);
  }
  return (
    <AuthPage
      scene="night"
      title="Forgot your"
      accent="password?"
      heading="Account recovery"
      step={1}
      total={3}
      detail="Use a test ID and email. You’ll see the code on the next screen."
    >
      <Field
        icon="user"
        label="Student or staff ID"
        placeholder="Enter your ID"
        value={id}
        onChangeText={setId}
        error={submitted && !id.trim() ? "Enter an ID." : null}
      />
      <Field
        icon="mail"
        label="Email address"
        placeholder="student@example.com"
        value={email}
        onChangeText={setEmail}
        onSubmitEditing={submit}
        keyboardType="email-address"
        returnKeyType="go"
        error={submitted && !validEmail(email) ? "Enter an email like student@example.com." : null}
      />
      <Primary label="Continue" onPress={submit} />
      <Link label="Back to sign in" icon="arrow-left" onPress={() => goToScreen("Login")} />
    </AuthPage>
  );
}
