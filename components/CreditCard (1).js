import * as React from "react";
import { Text, StyleSheet, View, TextInput, Pressable, Alert } from "react-native";
import { Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Rectangle201 from "../assets/Rectangle-201.svg";
import { NavigationContext } from "../NavigationContext";

const CreditCard = () => {
  const { navigate } = React.useContext(NavigationContext);
  const [cardNumber, setCardNumber] = React.useState("");
  const [expiry, setExpiry] = React.useState("");
  const [cvv, setCvv] = React.useState("");
  const [amount, setAmount] = React.useState("");

  const formatCardNumber = (text) => {
    const digits = text.replace(/\D/g, "").slice(0, 16);
    const groups = digits.match(/.{1,4}/g) || [];
    return groups.join(" ");
  };

  const onCardNumberChange = (text) => {
    setCardNumber(formatCardNumber(text));
  };

  const onExpiryChange = (text) => {
    const digits = text.replace(/\D/g, "").slice(0, 4);
    let formatted = digits;
    if (digits.length >= 3) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else if (digits.length >= 1) {
      formatted = digits;
    }
    setExpiry(formatted);
  };

  const onCvvChange = (text) => {
    setCvv(text.replace(/\D/g, "").slice(0, 3));
  };

  const handleDeposit = () => {
    Alert.alert(
      "Account Created Successfully",
      "Your account has been created successfully. Please wait 24 hours for activation. You can login again after the activation period.",
      [
        {
          text: "OK",
          onPress: () => navigate("Welcome"),
          style: "default"
        }
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.creditCard}>
      <View style={styles.depositDetailsParent}>
        <View style={[styles.depositDetails, styles.depositDetailsLayout]}>
          <View style={[styles.debitcreditParent, styles.depositDetailsLayout]}>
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
          placeholder="0000 0000 0000 0000"
          placeholderTextColor="#000"
          value={cardNumber}
          onChangeText={onCardNumberChange}
          keyboardType="number-pad"
          maxLength={19}
          multiline={false}
        />
      </View>
      <View style={styles.frameParent}>
        <View style={[styles.box, styles.input2Layout]}>
          <Text style={styles.boxLabel}>Expiration date</Text>
          <TextInput
            style={styles.boxInput}
            placeholder="MM/YY"
            placeholderTextColor="rgba(0, 0, 0, 0.5)"
            value={expiry}
            onChangeText={onExpiryChange}
            keyboardType="number-pad"
            maxLength={5}
            multiline={false}
          />
        </View>
        <View style={[styles.box, styles.input2Layout]}>
          <Text style={styles.boxLabel}>CVV</Text>
          <TextInput
            style={styles.boxInput}
            placeholder="3 digits"
            placeholderTextColor="#000"
            value={cvv}
            onChangeText={onCvvChange}
            keyboardType="number-pad"
            maxLength={3}
            multiline={false}
          />
        </View>
      </View>
      <View style={[styles.amountInputAreaWrapper, styles.inputFlexBox]}>
        <View style={[styles.amountInputArea, styles.amountLayout]}>
          <View
            style={[
              styles.enterTheAmountYouWantToDWrapper,
              styles.amountLayout,
            ]}
          >
            <Text style={[styles.enterTheAmount, styles.depositMoneyTypo]}>
              Enter the amount you want to deposit minimum is €5:
            </Text>
          </View>
          <TextInput
            style={[styles.input3, styles.inputFlexBox]}
            placeholder="€5"
            placeholderTextColor="#000"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            multiline={false}
          />
        </View>
      </View>
      <View style={styles.buttonAreaWrapper}>
        <Pressable onPress={handleDeposit}>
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
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  depositDetailsLayout: {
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
  inputFlexBox: {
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
  creditCard: {
    height: 547,
    alignItems: "flex-end",
    gap: 28,
    zIndex: null,
    width: 322,
  },
  depositDetailsParent: {
    height: 234,
    paddingBottom: 5,
    gap: 11,
    zIndex: null,
    width: 322,
  },
  depositDetails: {
    width: 289,
    paddingLeft: 10,
    flexDirection: "row",
  },
  debitcreditParent: {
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
  frameParent: {
    width: 316,
    gap: 12,
    height: 66,
    flexDirection: "row",
    zIndex: null,
  },
  frameChild: {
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
  box: {
    paddingHorizontal: 8,
    paddingTop: 6,
    paddingBottom: 8,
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
  boxLabel: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 6,
    fontFamily: "Arimo-Regular",
  },
  boxInput: {
    fontSize: 14,
    color: "#000",
  },
  amountInputAreaWrapper: {
    width: 308,
    paddingRight: 4,
    height: 103,
    zIndex: null,
  },
  amountInputArea: {
    gap: 13,
    height: 103,
  },
  enterTheAmountYouWantToDWrapper: {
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

export default CreditCard;
