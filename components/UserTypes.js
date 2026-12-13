import * as React from "react";
import { StyleSheet, View, Text } from "react-native";
import { Image } from "expo-image";
import Card from "./common/Card";
import {
  Color,
  FontFamily,
  FontSize,
} from "../GlobalStyles";

// User type configuration - defined outside component to prevent recreation on each render
const USER_TYPES = [
  {
    icon: require("../assets/image-321.png"),
    title: "Students",
    description: "Manage scholarships, pay fees, and receive stipends.",
  },
  {
    icon: require("../assets/image-34.png"),
    title: "Staff & Professors",
    description: "Access salary and campus financial services",
  },
  {
    icon: require("../assets/image-35.png"),
    title: "Researchers",
    description: "Simplify grant payments and project fund transfers.",
  },
];

const UserTypes = () => {
  return (
    <View style={styles.container}>
      <Card transparent style={styles.card}>
        {USER_TYPES.map((type, index) => (
          <View key={index} style={styles.typeRow}>
            <View style={styles.iconContainer}>
              <Image
                style={styles.icon}
                contentFit="cover"
                source={type.icon}
              />
            </View>
            <View style={styles.textContent}>
              <Text style={styles.title}>{type.title}</Text>
              <Text style={styles.description}>{type.description}</Text>
            </View>
          </View>
        ))}
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  card: {
    gap: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  typeRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Color.labelsPrimary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  icon: {
    width: 24,
    height: 24,
  },
  textContent: {
    flex: 1,
    gap: 1,
    paddingTop: 2,
  },
  title: {
    fontSize: FontSize.fs_13,
    lineHeight: 18,
    fontWeight: "700",
    fontFamily: FontFamily.arimoBold,
    color: Color.labelsPrimary,
    textAlign: "left",
  },
  description: {
    fontSize: FontSize.fs_11,
    lineHeight: 14,
    fontFamily: FontFamily.arimoRegular,
    color: Color.labelsPrimary,
    textAlign: "left",
    opacity: 0.9,
  },
});

export default UserTypes;
