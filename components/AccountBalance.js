import * as React from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import Icon1 from "../assets/Icon.svg";
import {
  Gap,
  Padding,
  FontFamily,
  LineHeight,
  FontSize,
  Color,
  BoxShadow,
  Border,
} from "../GlobalStyles";

const AccountBalance = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        style={styles.card}
        locations={[0, 1]}
        colors={["#5f155f", "#c52bc5"]}
      >
        <View style={styles.balanceSection}>
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <View style={styles.balanceAmount}>
              <Feather name="eye" style={styles.eyeIcon} size={32} color="white" />
              <Text style={styles.amount}>€5.450.000,75</Text>
            </View>
          </View>
          <View style={styles.accountBadge}>
            <Text style={styles.accountType}>Student Account</Text>
          </View>
        </View>
        <View style={styles.detailsSection}>
          <View style={styles.ibanInfo}>
            <Text style={styles.ibanLabel}>IBAN</Text>
            <Text style={styles.ibanNumber}>PT50 0035 •••• •••• 1234</Text>
          </View>
          <Pressable style={styles.detailsButton}>
            <Text style={styles.detailsText}>Details</Text>
            <View style={styles.iconContainer}>
              <Icon1 style={styles.arrowIcon} width={16} height={16} />
            </View>
          </Pressable>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: Padding.padding_10,
  },
  card: {
    borderRadius: Border.br_14,
    borderStyle: "solid",
    borderColor: Color.colorGray300,
    borderWidth: 1,
    paddingHorizontal: Padding.padding_23,
    paddingVertical: Padding.padding_23,
    gap: 33,
    boxShadow: BoxShadow.shadow_drop4,
    elevation: 50,
  },
  balanceSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  balanceInfo: {
    gap: Gap.gap_4,
  },
  balanceLabel: {
    fontSize: FontSize.fs_16,
    lineHeight: LineHeight.lh_16,
    color: Color.colorLavender300,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  balanceAmount: {
    flexDirection: "row",
    alignItems: "center",
    gap: Gap.gap_12,
  },
  eyeIcon: {
    width: 32,
    height: 32,
    borderRadius: Border.br_20648900,
  },
  amount: {
    fontSize: FontSize.fs_20,
    lineHeight: LineHeight.lh_24,
    color: Color.labelsPrimary,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  accountBadge: {
    backgroundColor: Color.colorGray900,
    borderRadius: Border.br_20648900,
    paddingHorizontal: Padding.padding_12,
    paddingVertical: Padding.padding_6,
  },
  accountType: {
    fontSize: FontSize.fs_14,
    lineHeight: LineHeight.lh_16,
    color: Color.labelsPrimary,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  detailsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  ibanInfo: {
    gap: Gap.gap_4,
  },
  ibanLabel: {
    fontSize: FontSize.fs_15,
    lineHeight: LineHeight.lh_16,
    color: Color.colorLavender300,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  ibanNumber: {
    fontSize: FontSize.fs_20,
    lineHeight: LineHeight.lh_20,
    color: Color.labelsPrimary,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  detailsButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    borderRadius: Border.br_8,
    paddingHorizontal: Padding.padding_10,
    paddingVertical: Padding.padding_6,
  },
  detailsText: {
    fontSize: FontSize.fs_15,
    lineHeight: LineHeight.lh_16,
    color: Color.labelsPrimary,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  iconContainer: {
    width: 20,
    height: 19,
    backgroundColor: Color.colorGray800,
    borderRadius: Border.br_20648900,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowIcon: {
    width: 16,
    height: 16,
  },
});

export default AccountBalance;
