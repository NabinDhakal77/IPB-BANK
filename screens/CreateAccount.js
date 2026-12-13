import React from "react";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, PasswordForm } from "../components/AuthUI";

export default function CreateAccount() {
  const { goToScreen } = usePagerNavigation();
  return (
    <AuthPage
      scene="dawn"
      title="Secure your"
      accent="account."
      heading="Password and PIN"
      step={4}
      total={6}
      detail="Use a test password and a four-digit PIN."
    >
      <PasswordForm register onDone={() => goToScreen("TermsConditions")} />
    </AuthPage>
  );
}
