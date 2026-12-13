import * as React from "react";
import { TextInput, StyleSheet } from "react-native";
import { Color, Border, FontSize, FontFamily, Padding } from "../../GlobalStyles";

const Input = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  multiline = false,
  style,
  ...props
}) => {
  return (
    <TextInput
      style={[styles.input, multiline && styles.multiline, style]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Color.colorDarkgray}
      secureTextEntry={secureTextEntry}
      multiline={multiline}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: Color.colorGainsboro200,
    borderRadius: Border.br_8,
    borderWidth: 0.6,
    borderColor: Color.colorGainsboro100,
    borderStyle: "solid",
    paddingHorizontal: Padding.padding_16,
    paddingVertical: Padding.padding_12,
    fontSize: FontSize.fs_16,
    fontFamily: FontFamily.arimoRegular,
    color: Color.colorBlack,
    height: 48,
  },
  multiline: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: Padding.padding_12,
  },
});

export default Input;
