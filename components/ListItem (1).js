import * as React from "react";
import { Text } from "react-native";

const ListItem = ({ children, style }) => {
  return <Text style={style}>{children}</Text>;
};
export default ListItem;
