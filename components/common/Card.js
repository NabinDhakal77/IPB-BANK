import * as React from "react";
import { View, StyleSheet } from "react-native";
import { Color, Border, BoxShadow, Padding } from "../../GlobalStyles";

const Card = ({ children, style, transparent = false }) => {
  return (
    <View
      style={[
        styles.card,
        transparent && styles.transparent,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.labelsPrimary,
    borderRadius: Border.br_16,
    borderWidth: 0.6,
    borderColor: Color.colorGainsboro100,
    borderStyle: "solid",
    padding: Padding.padding_16,
    boxShadow: BoxShadow.shadow_drop1,
    elevation: 15,
  },
  transparent: {
    backgroundColor: Color.colorGray1100,
    borderColor: Color.colorGray1000,
  },
});

export default Card;
