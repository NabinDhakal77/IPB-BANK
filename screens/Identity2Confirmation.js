import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Camera, CameraView } from "expo-camera";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import Svg, { Ellipse } from "react-native-svg";
import { usePagerNavigation } from "../contexts/PagerContext";
import { IconButton, gold, grape, mist, ui, violetGradient } from "../components/BankUI";
import { Link, Primary } from "../components/AuthUI";

const steps = [
  "Look straight at the camera",
  "Slowly turn your head left",
  "Slowly turn your head right",
  "Tilt your head up slightly",
  "Tilt your head down slightly",
];

const messages = {
  checking: "Checking camera access…",
  requesting: "Waiting for camera permission…",
  permission: "Allow camera access to try the optional preview.",
  blocked:
    Platform.OS === "web"
      ? "Camera access is off. Check the camera permission for this site, then try again."
      : "Camera access is off. Allow camera access in your device settings, then return here.",
  unsupported: "Camera preview needs a supported browser and an HTTPS or localhost connection.",
  starting: "Starting the front camera…",
  failed: "The front camera couldn't start. Close other apps using it and try again.",
  complete: "No photo was saved or identity check performed.",
};

function FaceGuide() {
  return (
    <View style={[StyleSheet.absoluteFill, ui.center]} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 300 360" preserveAspectRatio="xMidYMid meet">
        <Ellipse
          cx="150"
          cy="180"
          rx="113"
          ry="148"
          fill="none"
          stroke="#321248"
          strokeOpacity={0.45}
          strokeWidth="5"
        />
        <Ellipse cx="150" cy="180" rx="113" ry="148" fill="none" stroke={gold} strokeWidth="3" />
      </Svg>
    </View>
  );
}

function permissionState(permission) {
  if (permission.granted) return "starting";
  if (!permission.canAskAgain || (Platform.OS === "web" && permission.status === "denied"))
    return "blocked";
  return "permission";
}

// Each retry and foreground transition gets a fresh session. Late callbacks from
// an old camera cannot mark the replacement preview ready.
function CameraSession({ step, advance, close, retry }) {
  const { bottom } = useSafeAreaInsets();
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (Platform.OS === "web" && !globalThis.navigator?.mediaDevices?.getUserMedia) {
        setStatus("unsupported");
        return;
      }
      try {
        const permission = await Camera.getCameraPermissionsAsync();
        if (!cancelled) setStatus(permissionState(permission));
      } catch {
        // Some browsers support getUserMedia but cannot query its permission.
        if (!cancelled) setStatus("permission");
      }
    }
    check();
    return () => {
      cancelled = true;
    };
  }, []);

  async function allow() {
    setStatus("requesting");
    try {
      const permission = await Camera.requestCameraPermissionsAsync();
      setStatus(permissionState(permission));
    } catch {
      setStatus("failed");
    }
  }

  useEffect(() => {
    if (status !== "starting") return;
    const timeout = setTimeout(
      () => setStatus((previous) => (previous === "starting" ? "failed" : previous)),
      12000,
    );
    return () => clearTimeout(timeout);
  }, [status]);

  const ready = status === "ready";
  const busy = ["starting", "checking", "requesting"].includes(status);
  const started = step >= 0;
  const instruction = started ? steps[step] : "Centre your face in the guide";
  const label = !started
    ? "Start preview"
    : step === steps.length - 1
      ? "Finish preview"
      : "Done";

  return (
    <>
      <View style={s.preview}>
        {(ready || status === "starting") && (
          <CameraView
            style={StyleSheet.absoluteFill}
            facing="front"
            onCameraReady={() =>
              setStatus((previous) => (previous === "starting" ? "ready" : previous))
            }
            onMountError={() => setStatus("failed")}
          />
        )}
        {ready ? (
          <FaceGuide />
        ) : (
          <View style={[StyleSheet.absoluteFill, ui.center, s.message]}>
            {busy ? (
              <ActivityIndicator size="large" color={gold} />
            ) : (
              <Feather
                name={status === "permission" ? "camera" : "camera-off"}
                color={gold}
                size={38}
              />
            )}
            <Text accessibilityLiveRegion="polite" style={s.messageText}>
              {messages[status]}
            </Text>
          </View>
        )}
      </View>
      <ScrollView
        style={s.controls}
        contentContainerStyle={[ui.width, s.content, { paddingBottom: bottom + 12 }]}
        keyboardShouldPersistTaps="handled"
      >
        {ready && (
          <>
            <Text style={[ui.heading, s.instruction]} accessibilityLiveRegion="polite">
              {instruction}
            </Text>
            <Primary label={label} onPress={advance} icon={started ? "check" : "arrow-right"} />
          </>
        )}
        {status === "permission" && <Primary label="Allow camera" onPress={allow} icon="camera" />}
        {(status === "blocked" || status === "failed") && (
          <Primary label="Try again" onPress={retry} icon="refresh-cw" />
        )}
        <Link
          label={ready && started ? "Cancel preview" : "Back to account setup"}
          onPress={close}
        />
      </ScrollView>
    </>
  );
}

export default function Identity2Confirmation() {
  const { top, bottom } = useSafeAreaInsets();
  const { history, goToPrevious, goToScreen } = usePagerNavigation();
  const [active, setActive] = useState(
    AppState.currentState == null || AppState.currentState === "active",
  );
  const [attempt, setAttempt] = useState(0);
  const [step, setStep] = useState(-1);
  const complete = step === steps.length;
  const focused = history[history.length - 1] === "Identity2Confirmation";
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) =>
      setActive(state === "active"),
    );
    return () => subscription?.remove();
  }, []);

  return (
    <View style={s.page}>
      <LinearGradient colors={violetGradient} style={{ paddingTop: top }}>
        <View style={[ui.row, ui.width, s.header]}>
          <IconButton
            label="Close camera preview"
            icon="x"
            style={ui.glass}
            color="white"
            onPress={goToPrevious}
          />
          <View style={ui.flex}>
            <Text style={[ui.heading, { color: "white" }]}>Camera preview</Text>
            <Text style={[ui.muted, { color: "#efe2ff" }]}>
              {complete
                ? "Complete"
                : step < 0
                  ? "Front camera"
                  : "Step " + (step + 1) + " of " + steps.length}
            </Text>
          </View>
        </View>
        <View style={s.track}>
          <View
            style={{
              backgroundColor: gold,
              height: 4,
              width: Math.min(100, ((step + 1) * 100) / steps.length) + "%",
            }}
          />
        </View>
      </LinearGradient>
      {complete ? (
        <>
          <View style={[s.preview, ui.center, s.message]}>
            <Feather name="check-circle" size={56} color={gold} />
            <Text style={[ui.title, { color: "white" }]}>Preview complete</Text>
            <Text style={s.messageText}>{messages.complete}</Text>
          </View>
          <View style={[s.content, { backgroundColor: mist, paddingBottom: bottom + 18 }]}>
            <Primary label="Continue" onPress={() => goToScreen("DashBoard")} />
          </View>
        </>
      ) : (
        focused &&
        active && (
          <CameraSession
            key={attempt}
            step={step}
            advance={() => setStep(step + 1)}
            retry={() => setAttempt((n) => n + 1)}
            close={goToPrevious}
          />
        )
      )}
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: grape },
  header: { paddingHorizontal: 18, paddingVertical: 12 },
  track: { backgroundColor: "#ffffff26" },
  preview: { flex: 1, backgroundColor: "#1d0d32", overflow: "hidden" },
  message: { backgroundColor: "#1d0d32", padding: 24, gap: 16 },
  messageText: { ...ui.copy, color: "white", textAlign: "center", maxWidth: 340 },
  controls: { flexGrow: 0, maxHeight: "48%", backgroundColor: mist },
  content: { paddingHorizontal: 20, paddingTop: 18, gap: 10 },
  instruction: { textAlign: "center", marginBottom: 4 },
});
