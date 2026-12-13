import React, { useState } from "react";
import { View } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { usePagerNavigation } from "../contexts/PagerContext";
import { AuthPage, PasswordForm, Primary } from "../components/AuthUI";
import { ui, plum } from "../components/BankUI";

export default function NewPassword() {
  const { goToScreen } = usePagerNavigation();
  const [done, setDone] = useState(false);
  const login = () => goToScreen("Login");
  if (done)
    return (
      <AuthPage
        scene="night"
        title="All"
        accent="done."
        heading="Password check complete"
        back={login}
        detail="Offline session. No account password was changed or saved."
      >
        <View style={[ui.center, { padding: 20 }]}>
          <Feather name="check-circle" size={64} color={plum} />
        </View>
        <Primary label="Back to sign in" onPress={login} />
      </AuthPage>
    );
  return (
    <AuthPage
      scene="night"
      title="Set a new"
      accent="password."
      heading="Account recovery"
      step={3}
      total={3}
      detail="Use a test password only."
    >
      <PasswordForm onDone={() => setDone(true)} />
    </AuthPage>
  );
}
