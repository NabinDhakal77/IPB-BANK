import * as React from "react";
import { Image } from "react-native";
import { StyleSheet, View, Text, Pressable } from "react-native";
import Icon1 from "../assets/Icon1.svg";
import { Color } from "../GlobalStyles";

const FrameComponent1 = () => {
  return (
    <View style={[styles.frameParent, styles.frameLayout]}>
      <View style={[styles.frameWrapper, styles.wrapperLayout]}>
        <View style={[styles.containerWrapper, styles.wrapperLayout]}>
          <View style={styles.container}>
            <Image
              style={styles.containerIcon}
              resizeMode="cover"
              source={require("../assets/Container.png")}
            />
          </View>
        </View>
      </View>
      <View style={[styles.frameGroup, styles.frameLayout]}>
        <View style={styles.buttonLayout}>
          <Pressable
            style={[styles.button, styles.buttonLayout]}
            onPress={() => {}}
          >
            <View style={[styles.account, styles.buttonLayout]}>
              <View
                style={[styles.wrapperButtonWrapper, styles.wrapperFlexBox]}
              >
                <View style={styles.wrapperButton}>
                  <Image
                    style={styles.buttonIconPosition}
                    resizeMode="cover"
                    source={require("../assets/Button1.png")}
                  />
                </View>
              </View>
              <View style={styles.container2}>
                <View style={styles.heading3}>
                  <Text style={[styles.takePhoto, styles.takePhotoTypo]}>
                    Take Photo
                  </Text>
                </View>
                <View style={styles.paragraph}>
                  <Text style={styles.updateYourDetails}>
                    Update your details
                  </Text>
                </View>
              </View>
            </View>
          </Pressable>
        </View>
        <View style={styles.buttonLayout}>
          <View style={[styles.button, styles.buttonLayout]}>
            <View style={[styles.account, styles.buttonLayout]}>
              <View
                style={[styles.wrapperButtonWrapper, styles.wrapperFlexBox]}
              >
                <View style={styles.wrapperButton}>
                  <Image
                    style={styles.buttonIconPosition}
                    resizeMode="cover"
                    source={require("../assets/Button.png")}
                  />
                </View>
              </View>
              <View style={styles.container2}>
                <View style={styles.heading3}>
                  <Text
                    style={[styles.chooseFromGallery, styles.takePhotoTypo]}
                  >
                    Choose from Gallery
                  </Text>
                </View>
                <View style={styles.paragraph}>
                  <Text style={styles.updateYourDetails}>
                    Update your details
                  </Text>
                </View>
              </View>
              <View style={[styles.iconWrapper, styles.wrapperFlexBox]}>
                <Icon11 style={styles.icon} width={20} height={20} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  frameLayout: {
    width: 381,
    zIndex: null,
  },
  wrapperLayout: {
    height: 115,
    flexDirection: "row",
  },
  buttonLayout: {
    height: 88,
    flexDirection: "row",
    width: 381,
  },
  wrapperFlexBox: {
    justifyContent: "flex-end",
    zIndex: null,
  },
  takePhotoTypo: {
    color: "#111828",
    fontFamily: "Arimo-Bold",
    fontWeight: "700",
    lineHeight: 24,
    fontSize: 16,
    textAlign: "left",
    height: 24,
  },
  frameParent: {
    height: 369,
    gap: 43,
    zIndex: null,
  },
  frameWrapper: {
    width: 251,
    paddingLeft: 129,
    flexDirection: "row",
    zIndex: null,
  },
  containerWrapper: {
    width: 122,
    flexDirection: "row",
  },
  container: {
    width: 122,
  },
  containerIcon: {
    alignSelf: "stretch",
    maxWidth: "100%",
    overflow: "hidden",
    width: "100%",
    borderRadius: 20648900,
    height: 115,
  },
  frameGroup: {
    height: 211,
    gap: 35,
    zIndex: null,
  },
  button: {
    paddingLeft: 3,
    paddingTop: 5,
    paddingRight: 0,
    paddingBottom: 0,
  },
  account: {
    boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.1)",
    elevation: 15,
    borderRadius: 16,
    backgroundColor: Color.labelsPrimary,
    alignItems: "flex-end",
    paddingHorizontal: 19,
    paddingTop: 16,
    paddingBottom: 22,
    gap: 17,
  },
  wrapperButtonWrapper: {
    height: 50,
    paddingBottom: 2,
    width: 48,
    justifyContent: "flex-end",
  },
  wrapperButton: {
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow:
      "0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1)",
    width: 48,
    borderRadius: 20648900,
  },
  buttonIconPosition: {
    transform: [
      {
        scale: 1.5,
      },
    ],
    top: 10,
    left: 0,
    position: "absolute",
    objectFit: "contain",
    height: "100%",
    boxShadow:
      "0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1)",
    width: "100%",
  },
  container2: {
    height: 44,
    width: 241,
  },
  heading3: {
    paddingTop: 0,
    paddingBottom: 1,
    height: 24,
    width: 241,
    flexDirection: "row",
  },
  takePhoto: {
    width: 89,
    textAlign: "left",
  },
  paragraph: {
    height: 20,
    width: 241,
    flexDirection: "row",
  },
  updateYourDetails: {
    width: 124,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: "Arimo-Regular",
    color: "#4a5565",
    height: 20,
    textAlign: "left",
  },
  chooseFromGallery: {
    width: 161,
    textAlign: "left",
  },
  iconWrapper: {
    height: 32,
    paddingBottom: 12,
    width: 20,
  },
  icon: {
    color: "#99a1af",
    width: 20,
    height: 20,
  },
});

export default FrameComponent1;
