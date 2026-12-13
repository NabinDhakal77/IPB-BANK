import * as React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Color, FontFamily, FontSize, Border, BoxShadow, Padding } from "../../GlobalStyles";

const Button = ({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  style,
  textStyle,
  disabled = false,
}) => {
  const getButtonColors = () => {
    switch (variant) {
      case "gradient":
        return ["#ffb900", "#fd9a00"];
      case "purple":
        return ["rgba(128, 0, 128, 0.89)", "rgba(26, 0, 26, 0.89)"];
      case "secondary":
        return [Color.colorDarkviolet, Color.colorDarkviolet];
      default:
        // Primary variant: white background
        return [Color.labelsPrimary, Color.labelsPrimary];
    }
  };

  const getTextColor = () => {
    // Primary (white bg) uses purple text, others use white text
    return variant === "primary" ? Color.colorBlueviolet : Color.labelsPrimary;
  };

  const getSizeStyle = () => {
    switch (size) {
      case "small":
        return { height: 40, paddingHorizontal: Padding.padding_12 };
      case "large":
        return { height: 56, paddingHorizontal: Padding.padding_24 };
      default:
        return { height: 48, paddingHorizontal: Padding.padding_16 };
    }
  };

  const colors = getButtonColors();

  return (
    <LinearGradient
      colors={colors}
      locations={[0, 1]}
      style={[
        styles.button,
        getSizeStyle(),
        disabled && styles.disabled,
        style,
      ]}
    >
      <Pressable
        style={styles.pressable}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            styles.text,
            { color: getTextColor() },
            textStyle,
          ]}
        >
          {title}
        </Text>
      </Pressable>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: Border.br_14,
    boxShadow: BoxShadow.shadow_drop1,
    elevation: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  pressable: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontFamily: FontFamily.arimoBold,
    fontWeight: "700",
    fontSize: FontSize.fs_16,
    textAlign: "center",
  },
  disabled: {
    opacity: 0.5,
  },
});

export default Button;
