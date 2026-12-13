import React from "react";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, VerificationInput } from "../components/AuthUI";

export default function VerificationCode() {
  const { goToScreen } = usePagerNavigation();
  return (
    <AuthPage
      scene="night"
      title="Verify your"
      accent="code."
      heading="Account recovery"
      step={2}
      total={3}
      detail="Use the code below to continue. No email was sent."
    >
      <VerificationInput onConfirm={() => goToScreen("NewPassword")} />
    </AuthPage>
  );
}
