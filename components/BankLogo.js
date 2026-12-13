import * as React from "react";
import { StyleSheet, View, Text } from "react-native";
import { Image } from "expo-image";
import {
  Color,
  FontFamily,
  FontSize,
} from "../GlobalStyles";

const BankLogo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoWrapper}>
        <Image
          style={styles.logo}
          contentFit="contain"
          source={require("../assets/ipb-logo.png")}
        />
      </View>
      <Text style={styles.bankTitle}>IPB Bank</Text>
      <View style={styles.infoSection}>
        <Text style={styles.instituteName}>
          Instituto Politécnico de Bragança
        </Text>
        <Text style={styles.serviceDescription}>
          Academic Banking Services
        </Text>
      </View>
      <Text style={styles.welcomeText}>Welcome to IPB Bank</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 15,
    paddingVertical: 8,
    gap: 4,
    alignItems: "center",
  },
  logoWrapper: {
    width: 70,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: "100%",
    height: "100%",
  },
  bankTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
    fontFamily: FontFamily.arimoBold,
    color: Color.labelsPrimary,
    textAlign: "center",
  },
  infoSection: {
    gap: 0,
    alignItems: "center",
  },
  instituteName: {
    fontSize: FontSize.fs_12,
    lineHeight: 16,
    fontWeight: "600",
    fontFamily: FontFamily.arimoBold,
    color: Color.colorLavender100,
    textAlign: "center",
  },
  serviceDescription: {
    fontSize: FontSize.fs_10,
    lineHeight: 14,
    fontFamily: FontFamily.interRegular,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
  },
  welcomeText: {
    fontSize: 18,
    letterSpacing: 0.5,
    fontWeight: "800",
    fontFamily: FontFamily.inknutAntiquaExtraBold,
    color: Color.colorGold,
    textAlign: "center",
    marginTop: 8,
  },
});

export default BankLogo;
