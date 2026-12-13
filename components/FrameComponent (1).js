import * as React from "react";
import { Image } from "expo-image";
import { StyleSheet, View, Pressable, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";



const FrameComponent = () => {
  return (
    <View style={styles.statusBarIphoneParent}>

      <View style={styles.container}>
        <Image
          style={styles.image39Icon}
          contentFit="cover"
          source={require("../assets/Frame-44.png")}
        />
      </View>
      <Image
        style={styles.ipbIcon}
        contentFit="cover"
        source={require("../assets/icon.png")}
      />
      <LinearGradient
        style={styles.pressableSpaceBlock}
        locations={[0, 1]}
        colors={["#ffb900", "#fd9a00"]}
      >
        <Pressable style={styles.pressableSpaceBlock}>
          <View style={styles.text}>
            <Text style={styles.cr}>CR</Text>
          </View>
        </Pressable>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  statusBarIphoneParent: {
    width: 516,
    alignItems: "center",
    flexWrap: "wrap",
    alignContent: "center",
    rowGap: 16,
    columnGap: 96,
    zIndex: 0,
    flexDirection: "row",
  },
  container: {
    marginLeft: -38,
    height: 118,
    width: 118,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20648900,
  },
  image39Icon: {
    position: "absolute",
    top: 11,
    left: 49,
    width: 38,
    height: 38,
  },
  ipbIcon: {
    height: 91,
    width: 91,
  },
  pressableSpaceBlock: {
    backgroundColor: "transparent",
    paddingBottom: 8,
    paddingRight: 16,
    paddingTop: 12,
    paddingLeft: 18,
    elevation: 15,
    boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.1)",
    height: "100%",
    width: "100%",
    borderRadius: 20648900,
    flexDirection: "row",
  },
  text: {
    height: 30,
    width: 16,
    paddingHorizontal: 0,
    paddingBottom: 6,
    flexDirection: "row",
  },
  cr: {
    height: 24,
    width: 32,
    fontSize: 20,
    lineHeight: 24,
    fontFamily: "Arimo-Regular",
    color: "#1c398e",
    textAlign: "left",
  },
});

export default FrameComponent;
