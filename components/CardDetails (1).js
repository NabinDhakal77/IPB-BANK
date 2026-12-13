import * as React from "react";
import { Text, StyleSheet, View, TextInput } from "react-native";
import { Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Rectangle201 from "../assets/Rectangle-201.svg";

const CardDetails = () => {
  return (
    <View style={styles.cardDetails}>
      <View style={styles.paymentFields}>
        <View style={[styles.inputs, styles.inputsLayout]}>
          <View style={[styles.creditCard, styles.inputsLayout]}>
            <Text style={[styles.debitcredit, styles.debitcreditLayout]}>
              DEBIT/CREDIT
            </Text>
            <View style={styles.image36Wrapper}>
              <Image
                style={styles.image36Icon}
                resizeMode="cover"
                source={require("../assets/image-36.png")}
              />
            </View>
          </View>
        </View>
        <Text
          style={[styles.addYourCard, styles.addYourCardTypo]}
        >{`Add your card details `}</Text>
        <TextInput
          style={[styles.input, styles.inputBorder]}
          placeholder="0000  0000  0000  0000"
          multiline={true}
          placeholderTextColor="#000"
        />
      </View>
      <View style={styles.dateDetails}>
        <TextInput
          style={[styles.expiration, styles.input2Layout]}
          placeholder="MM/YY"
          multiline={true}
          placeholderTextColor="rgba(0, 0, 0, 0.5)"
        />
        <TextInput
          style={[styles.input2, styles.input2Layout]}
          placeholder="3 digits"
          multiline={true}
          placeholderTextColor="#000"
        />
      </View>
      <View style={[styles.depositDetails, styles.input3FlexBox]}>
        <View style={[styles.amountDetails, styles.amountLayout]}>
          <View style={[styles.amountLabel, styles.amountLayout]}>
            <Text style={[styles.enterTheAmount, styles.depositMoneyTypo]}>
              Enter the amount you want to deposit minimum is €5:
            </Text>
          </View>
          <TextInput
            style={[styles.input3, styles.input3FlexBox]}
            placeholder="€5"
            multiline={false}
            placeholderTextColor="#000"
          />
        </View>
      </View>
      <View style={styles.buttonAreaWrapper}>
        <LinearGradient
          style={[styles.buttonArea, styles.buttonLayout]}
          locations={[0, 1]}
          colors={["#ffb900", "#fe9a00"]}
        >
          <Rectangle201
            style={[styles.buttonAreaChild, styles.buttonLayout]}
            width={229}
            height={59}
          />
          <Text style={[styles.depositMoney, styles.depositMoneyTypo]}>
            Deposit Money
          </Text>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inputsLayout: {
    height: 106,
    zIndex: null,
  },
  debitcreditLayout: {
    textAlign: "center",
    lineHeight: 40,
    height: 40,
  },
  addYourCardTypo: {
    color: "#000",
    fontFamily: "Arimo-Bold",
    fontWeight: "700",
  },
  inputBorder: {
    fontFamily: "Arimo-Regular",
    overflow: "hidden",
    borderWidth: 0.6,
    borderColor: "#e3dcdc",
    borderStyle: "solid",
    backgroundColor: "#e2e1e1",
    borderRadius: 8,
    elevation: 4,
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  },
  input2Layout: {
    width: 152,
  },
  input3FlexBox: {
    justifyContent: "flex-end",
    flexDirection: "row",
  },
  amountLayout: {
    width: 304,
    zIndex: null,
  },
  depositMoneyTypo: {
    textAlign: "left",
    fontSize: 14,
  },
  buttonLayout: {
    borderRadius: 14,
    width: 229,
    height: 59,
  },
  cardDetails: {
    height: 547,
    alignItems: "flex-end",
    gap: 28,
    zIndex: null,
    width: 322,
  },
  paymentFields: {
    height: 234,
    paddingBottom: 5,
    gap: 11,
    zIndex: null,
    width: 322,
  },
  inputs: {
    width: 289,
    paddingLeft: 10,
    flexDirection: "row",
  },
  creditCard: {
    width: 279,
    gap: 1,
  },
  debitcredit: {
    width: 282,
    fontSize: 40,
    fontFamily: "Inter-Bold",
    color: "#a8367a",
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 40,
    height: 40,
  },
  image36Wrapper: {
    width: 172,
    paddingLeft: 107,
    height: 65,
    flexDirection: "row",
    zIndex: null,
  },
  image36Icon: {
    width: 65,
    height: 65,
  },
  addYourCard: {
    width: 165,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 40,
    height: 40,
    color: "#000",
    fontFamily: "Arimo-Bold",
  },
  input: {
    height: 60,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 14,
    flexDirection: "row",
    width: 322,
  },
  dateDetails: {
    width: 316,
    gap: 12,
    height: 66,
    flexDirection: "row",
    zIndex: null,
  },
  expiration: {
    paddingTop: 1,
    height: 66,
  },
  input2: {
    paddingHorizontal: 6,
    paddingTop: 5,
    paddingBottom: 12,
    fontSize: 14,
    fontFamily: "Arimo-Regular",
    overflow: "hidden",
    borderWidth: 0.6,
    borderColor: "#e3dcdc",
    borderStyle: "solid",
    backgroundColor: "#e2e1e1",
    borderRadius: 8,
    width: 152,
    elevation: 4,
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    height: 65,
  },
  depositDetails: {
    width: 308,
    paddingRight: 4,
    height: 103,
    zIndex: null,
  },
  amountDetails: {
    gap: 13,
    height: 103,
  },
  amountLabel: {
    paddingLeft: 2,
    height: 34,
    flexDirection: "row",
  },
  enterTheAmount: {
    width: 302,
    fontFamily: "Inter-Regular",
    color: "#8b117a",
    height: 34,
  },
  input3: {
    width: 299,
    height: 56,
    paddingHorizontal: 41,
    paddingTop: 18,
    paddingBottom: 20,
    fontFamily: "Arimo-Regular",
    overflow: "hidden",
    borderWidth: 0.6,
    borderColor: "#e3dcdc",
    borderStyle: "solid",
    backgroundColor: "#e2e1e1",
    borderRadius: 8,
    elevation: 4,
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    fontSize: 16,
  },
  buttonAreaWrapper: {
    width: 287,
    paddingRight: 58,
    height: 59,
    justifyContent: "flex-end",
    flexDirection: "row",
    zIndex: null,
  },
  buttonArea: {
    paddingLeft: 64,
    paddingTop: 16,
    paddingRight: 61,
    paddingBottom: 19,
    backgroundColor: "transparent",
    elevation: 4,
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    borderRadius: 14,
    width: 229,
    flexDirection: "row",
  },
  buttonAreaChild: {
    boxShadow:
      "0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25)",
    display: "none",
  },
  depositMoney: {
    height: 24,
    width: 103,
    lineHeight: 24,
    zIndex: 1,
    color: "#000",
    fontFamily: "Arimo-Bold",
    fontWeight: "700",
  },
});

export default CardDetails;
