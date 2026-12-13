import * as React from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { PagerProvider, usePagerNavigation } from "./contexts/PagerContext";
import { NavigationProvider } from "./contexts/NavigationContext";

// Import SCREENS
import { AccountProvider } from "./contexts/AccountContext";
import Root from "./screens/Root";
import Root1 from "./screens/Root1";
import Welcome from "./screens/Welcome";
import DashBoard from "./screens/DashBoard";
import JoinUS, { JoinCode, JoinRole } from "./screens/JoinUS";
import CreateAccount from "./screens/CreateAccount";
import IdentityConfirmation from "./screens/IdentityConfirmation";
import Identity2Confirmation from "./screens/Identity2Confirmation";
import Notification from "./screens/Notification";
import LOGOUT from "./screens/LOGOUT";
import PersonalInfo from "./screens/PersonalInfo";
import SecuritySettings from "./screens/SecuritySettings";
import NotificationSettings from "./screens/NotificationSettings";
import AppPreferences from "./screens/AppPreferences";
import CardSettings from "./screens/CardSettings";
import FindBranchMap from "./screens/FindBranchMap";
import Deposit from "./screens/Deposit";
import MBWAY from "./screens/MBWAY";
import DEBIT from "./screens/DEBIT";
import APPLEPAY from "./screens/APPLEPAY";
import ForgotPassword from "./screens/ForgotPassword";
import VerificationCode from "./screens/VerificationCode";
import NewPassword from "./screens/NewPassword";

/**
 * Screen configuration - easy to add/remove/reorder screens
 * Each screen has a name (for programmatic navigation) and component
 */
const SCREENS = [
  { name: "Welcome", component: Welcome },
  { name: "Login", component: Root },
  { name: "JoinUS", component: JoinUS },
  { name: "JoinCode", component: JoinCode },
  { name: "JoinRole", component: JoinRole },
  { name: "CreateAccount", component: CreateAccount },
  { name: "TermsConditions", component: Root1 },
  { name: "IdentityConfirmation", component: IdentityConfirmation },
  { name: "Identity2Confirmation", component: Identity2Confirmation },
  { name: "DashBoard", component: DashBoard },
  { name: "Notification", component: Notification },
  { name: "LOGOUT", component: LOGOUT },
  { name: "PersonalInfo", component: PersonalInfo },
  { name: "SecuritySettings", component: SecuritySettings },
  { name: "NotificationSettings", component: NotificationSettings },
  { name: "CardSettings", component: CardSettings },
  { name: "AppPreferences", component: AppPreferences },
  { name: "FindBranchMap", component: FindBranchMap },
  { name: "Deposit", component: Deposit },
  { name: "MBWAY", component: MBWAY },
  { name: "Debit", component: DEBIT },
  { name: "APPLEPAY", component: APPLEPAY },
  { name: "ForgotPassword", component: ForgotPassword },
  { name: "VerificationCode", component: VerificationCode },
  { name: "NewPassword", component: NewPassword },
];

function AppContent() {
  const { history, screenMap } = usePagerNavigation();
  return (
    <NavigationProvider>
      <StatusBar barStyle="light-content" backgroundColor="#5145aa" />
      <AccountProvider key={history[0]}>
        {history.map((name, i) => {
          const Screen = SCREENS[screenMap[name]].component;
          return (
            <View
              key={name}
              style={i === history.length - 1 ? styles.container : { display: "none" }}
            >
              <Screen />
            </View>
          );
        })}
      </AccountProvider>
    </NavigationProvider>
  );
}

/**
 * Root App Component
 */
const App = () => {
  const [fontsLoaded, error] = useFonts({
    "Arimo-Regular": require("./assets/fonts/Arimo-Regular.ttf"),
    "Arimo-Bold": require("./assets/fonts/Arimo-Bold.ttf"),
    "InknutAntiqua-ExtraBold": require("./assets/fonts/InknutAntiqua-ExtraBold.ttf"),
    "Inter-Regular": require("./assets/fonts/Inter-Regular.ttf"),
    "Inter-SemiBold": require("./assets/fonts/Inter-SemiBold.ttf"),
    "Inter-Bold": require("./assets/fonts/Inter-Bold.ttf"),
    "Arima-Bold": require("./assets/fonts/Arima-Bold.ttf"),
  });

  if (!fontsLoaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <PagerProvider screens={SCREENS}>
          <AppContent />
        </PagerProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});

export default App;
