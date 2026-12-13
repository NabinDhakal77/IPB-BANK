import * as React from "react";
import { StyleSheet, View, Pressable, Text } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { usePagerNavigation } from "../contexts/PagerContext";
import {
  FontFamily,
  LineHeight,
  FontSize,
  Height,
  Padding,
  Border,
  BoxShadow,
  Gap,
  Color,
} from "../GlobalStyles";

const NotificationHeader = () => {
  const { goToScreen } = usePagerNavigation();

  return (
    <LinearGradient
      style={styles.container}
      locations={[0, 1]}
      colors={["rgba(128, 0, 128, 0.89)", "rgba(26, 0, 26, 0.89)"]}
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => goToScreen("DashBoard")}
        >
          <Image
            style={styles.icon}
            contentFit="cover"
            source={require("../assets/image-38.png")}
          />
        </Pressable>
        <View style={styles.headerContent}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>Notifications</Text>
            <Text style={styles.subtitle}>3 unread messages</Text>
          </View>
          <Pressable style={styles.markReadButton}>
            <Text style={styles.markReadText}>Mark all read</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.filterButtons}>
        <Pressable style={[styles.filterButton, styles.activeButton]}>
          <Text style={[styles.buttonText, styles.activeText]}>All (10)</Text>
        </Pressable>
        <Pressable style={[styles.filterButton, styles.inactiveButton]}>
          <Text style={[styles.buttonText, styles.inactiveText]}>
            Unread (3)
          </Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Padding.padding_20,
    paddingTop: 95,
    paddingBottom: 51,
    gap: Gap.gap_22,
    backgroundColor: "transparent",
    boxShadow: BoxShadow.shadow_drop,
    elevation: 12,
  },
  header: {
    flexDirection: "row",
    gap: Gap.gap_18,
    alignItems: "flex-start",
  },
  backButton: {
    width: 38,
    height: 38,
  },
  icon: {
    width: "100%",
    height: "100%",
  },
  headerContent: {
    flex: 1,
  },
  titleSection: {
    marginBottom: Padding.padding_2,
  },
  title: {
    fontSize: FontSize.fs_24,
    lineHeight: LineHeight.lh_36,
    color: Color.labelsPrimary,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  subtitle: {
    fontSize: FontSize.fs_16,
    lineHeight: LineHeight.lh_24,
    color: Color.colorLavender200,
    fontFamily: FontFamily.arimoRegular,
    textAlign: "left",
  },
  markReadButton: {
    position: "absolute",
    right: 0,
    top: 20,
  },
  markReadText: {
    fontSize: FontSize.fs_14,
    lineHeight: LineHeight.lh_20,
    color: Color.colorGray1200,
    fontFamily: FontFamily.arimoBold,
    fontWeight: "700",
    textAlign: "left",
  },
  filterButtons: {
    flexDirection: "row",
    gap: Gap.gap_12,
    paddingLeft: Padding.padding_5,
  },
  filterButton: {
    width: 184,
    height: Height.height_48,
    paddingVertical: Padding.padding_12,
    borderRadius: Border.br_14,
    justifyContent: "center",
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: Color.labelsPrimary,
    boxShadow: BoxShadow.shadow_drop1,
    elevation: 15,
  },
  inactiveButton: {
    backgroundColor: Color.colorDarkviolet,
  },
  buttonText: {
    fontSize: FontSize.fs_16,
    lineHeight: LineHeight.lh_24,
    fontFamily: FontFamily.arimoBold,
    fontWeight: "700",
    textAlign: "left",
  },
  activeText: {
    color: Color.colorBlueviolet,
  },
  inactiveText: {
    color: Color.labelsPrimary,
  },
});

export default NotificationHeader;
