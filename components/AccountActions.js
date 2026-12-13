import * as React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import SignInPlaceholder from "../assets/Sign-In-Placeholder.svg";
import { usePagerNavigation } from "../contexts/PagerContext";
import {
  FontFamily,
  FontSize,
  Color,
} from "../GlobalStyles";

const AccountActions = () => {
  const { goToScreen } = usePagerNavigation();
  return (
    <View style={styles.accountActions}>
      <Pressable style={styles.accessControl} onPress={() => goToScreen("Login")}>
        <LinearGradient
          style={styles.buttonGradient}
          locations={[0, 1]}
          colors={["#FFB900", "#FF9500"]}
        >
          <Text style={styles.signInText}>Sign In to Your Account</Text>
          <View style={styles.arrowContainer}>
            <SignInPlaceholder
              width={24}
              height={22}
            />
          </View>
        </LinearGradient>
      </Pressable>
      <Pressable style={styles.createAccountButton} onPress={() => goToScreen("JoinUS")}>
        <Text style={styles.createAccountText}>Create New Account</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  accountActions: {
    gap: 10,
    width: "90%",
    paddingHorizontal: 8,
  },
  accessControl: {
    height: 46,
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  signInText: {
    color: "#1a1a2e",
    fontFamily: FontFamily.arimoBold,
    fontWeight: "700",
    fontSize: FontSize.fs_14,
    textAlign: "center",
  },
  arrowContainer: {
    position: "absolute",
    right: 20,
  },
  createAccountButton: {
    height: 46,
    width: "100%",
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  createAccountText: {
    color: Color.labelsPrimary,
    fontFamily: FontFamily.arimoBold,
    fontWeight: "700",
    fontSize: FontSize.fs_14,
    textAlign: "center",
  },
});

export default AccountActions;
