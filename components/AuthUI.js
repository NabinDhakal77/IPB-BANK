import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePagerNavigation } from "../contexts/PagerContext";
import Landscape from "./Landscape";
import {
  Brand,
  Tap,
  IconButton,
  ui,
  ink,
  plum,
  gold,
  mist,
  grape,
  bold,
  regular,
  green,
  muted,
} from "./BankUI";

export function AuthPage({
  title,
  accent,
  heading,
  detail,
  step,
  total,
  back,
  children,
  scene = "sunset",
}) {
  const { top, bottom } = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  const { goToPrevious } = usePagerNavigation();
  const compact = height < 740 || width < 360;
  const inset = compact ? 18 : 24;
  return (
    <KeyboardAvoidingView
      style={[ui.flex, { backgroundColor: grape }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={[ui.width, { flexGrow: 1, backgroundColor: grape }]}>
          <View
            style={{
              paddingTop: top + 12,
              paddingHorizontal: inset,
              paddingBottom: 54,
              minHeight: top + (compact ? 206 : 248),
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <Landscape scene={scene} />
            <View style={ui.spread}>
              <IconButton
                icon="arrow-left"
                label="Back"
                style={ui.glass}
                color="white"
                onPress={back || goToPrevious}
              />
              <Brand />
              <View style={{ width: 44 }} />
            </View>
            <View accessibilityRole="header" accessible accessibilityLabel={title + " " + accent}>
              <Text style={[s.headline, compact && { fontSize: 29, lineHeight: 34 }]}>{title}</Text>
              <Text
                style={[s.headline, compact && { fontSize: 29, lineHeight: 34 }, { color: gold }]}
              >
                {accent}
              </Text>
            </View>
          </View>
          <View
            style={[
              s.sheet,
              { paddingHorizontal: inset, paddingBottom: bottom + 24, gap: compact ? 14 : 18 },
            ]}
          >
            <View style={{ gap: 7 }}>
              <View style={ui.spread}>
                <Text style={[ui.heading, ui.flex]}>{heading}</Text>
                {step != null && (
                  <Text style={ui.link}>
                    {step} of {total}
                  </Text>
                )}
              </View>
              {step != null && (
                <View
                  style={[ui.row, { gap: 5, marginVertical: 5 }]}
                  accessibilityLabel={"Step " + step + " of " + total}
                >
                  {Array.from({ length: total }, (_, i) => (
                    <View
                      key={i}
                      style={{
                        flex: 1,
                        borderRadius: 6,
                        height: 5,
                        backgroundColor: i < step ? plum : "#dcdaf4",
                      }}
                    />
                  ))}
                </View>
              )}
              {detail && <Text style={[ui.muted, { fontSize: 14, lineHeight: 20 }]}>{detail}</Text>}
            </View>
            {children}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Field({ label, icon, secret = false, error, style, inputStyle, ...props }) {
  const [focus, setFocus] = useState(false);
  const [show, setShow] = useState(false);
  return (
    <View style={[{ gap: 7 }, style]}>
      <Text style={ui.name}>{label}</Text>
      <View
        style={[
          ui.row,
          s.field,
          focus && { borderColor: plum },
          !!error && { borderColor: "#b42b55" },
        ]}
      >
        <Feather name={icon} color={plum} size={19} />
        <TextInput
          autoComplete="off"
          autoCorrect={false}
          autoCapitalize="none"
          importantForAutofill="no"
          style={[ui.flex, s.input, inputStyle]}
          accessibilityLabel={label}
          placeholderTextColor="#697189"
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          secureTextEntry={secret && !show}
          selectionColor={plum}
          {...props}
        />
        {secret && (
          <IconButton
            color={plum}
            icon={show ? "eye-off" : "eye"}
            label={(show ? "Hide " : "Show ") + label}
            onPress={() => setShow(!show)}
          />
        )}
      </View>
      {!!error && <Notice>{error}</Notice>}
    </View>
  );
}

export function Notice({ children }) {
  return (
    <Text accessibilityLiveRegion="polite" style={[ui.muted, { color: "#a7154c" }]}>
      {children}
    </Text>
  );
}

export function Primary({ label, onPress, icon = "arrow-right" }) {
  return (
    <Tap label={label} onPress={onPress}>
      <LinearGradient
        colors={["#5042aa", "#5b4cb8", "#6658c5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.3 }}
        style={[ui.row, ui.center, s.primary]}
      >
        <Text style={[ui.name, { color: "white", fontSize: 16 }]}>{label}</Text>
        <Feather name={icon} size={19} color="white" />
      </LinearGradient>
    </Tap>
  );
}

export function Link({ label, onPress, icon, style }) {
  return (
    <Tap
      label={label}
      style={[ui.row, ui.center, { minHeight: 44, gap: 7 }, style]}
      onPress={onPress}
    >
      {icon && <Feather name={icon} size={17} color={plum} />}
      <Text style={ui.link}>{label}</Text>
    </Tap>
  );
}

export const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function VerificationInput({ onConfirm }) {
  const [code, setCode] = useState("");
  const [example, setExample] = useState("482631");
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && code !== example;
  return (
    <>
      <View style={[ui.row, s.hint]}>
        <Feather name="message-circle" size={22} color={plum} />
        <View style={[ui.flex, { gap: 4 }]}>
          <Text style={ui.muted}>Local code</Text>
          <Text style={[ui.heading, { color: grape, letterSpacing: 3 }]}>{example}</Text>
        </View>
        <Link label="Use code" onPress={() => setCode(example)} />
      </View>
      <Field
        icon="hash"
        label="Verification code"
        keyboardType="number-pad"
        placeholder="000000"
        value={code}
        onChangeText={(value) => setCode(value.replace(/\D/g, "").slice(0, 6))}
        inputStyle={{ fontFamily: bold, fontSize: 21, letterSpacing: 5 }}
        error={error ? "Enter the six digits shown above." : null}
      />
      <Primary
        label="Verify code"
        onPress={() => (code === example ? onConfirm() : setSubmitted(true))}
      />
      <Link
        icon="refresh-cw"
        label="Generate new code"
        onPress={() => {
          setExample(String(((Number(example) + 163751) % 900000) + 100000));
          setCode("");
          setSubmitted(false);
        }}
      />
    </>
  );
}

function rules(value, numberRequired) {
  const list = [
    ["8+ characters", value.length >= 8],
    ["Uppercase", /[A-Z]/.test(value)],
    ["Symbol", /[^a-zA-Z0-9\s]/.test(value)],
  ];
  if (numberRequired) list.push(["Number", /\d/.test(value)]);
  return list;
}

export function PasswordForm({ register = false, onDone }) {
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const checks = rules(password, !register);
  const meets = checks.every(([, ok]) => ok);
  const same = password && password === repeat;
  const validPin = pin.length === 4 && pin === confirmPin;
  const valid = meets && same && (!register || validPin);
  return (
    <>
      <Field
        secret
        icon="lock"
        label={register ? "Password" : "New password"}
        placeholder="Create a password"
        value={password}
        onChangeText={setPassword}
        error={submitted && !meets ? "Meet each requirement below." : null}
      />
      <View style={{ gap: 8 }}>
        {[checks.slice(0, 2), checks.slice(2)].map((row, i) => (
          <View key={i} style={ui.row}>
            {row.map(([label, met]) => (
              <View key={label} style={[ui.flex, ui.row, { gap: 6 }]}>
                <Feather
                  name={met ? "check-circle" : "circle"}
                  size={15}
                  color={met ? green : muted}
                />
                <Text style={[ui.muted, { color: met ? green : muted }]}>{label}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
      <Field
        secret
        label="Confirm password"
        icon="shield"
        placeholder="Repeat password"
        value={repeat}
        onChangeText={setRepeat}
        error={(submitted || !!repeat) && !same ? "Passwords must match." : null}
      />
      {register && (
        <>
          <View style={ui.row}>
            {[
              [pin, setPin],
              [confirmPin, setConfirmPin],
            ].map(([value, set], i) => (
              <Field
                key={i}
                style={ui.flex}
                label={i ? "Confirm PIN" : "PIN"}
                icon="key"
                placeholder="0000"
                value={value}
                onChangeText={(v) => set(v.replace(/\D/g, "").slice(0, 4))}
                secureTextEntry
                keyboardType="number-pad"
              />
            ))}
          </View>
          {submitted && !validPin && (
            <Notice>Enter the same four digits in both PIN fields.</Notice>
          )}
        </>
      )}
      <Primary
        label={register ? "Continue" : "Finish reset"}
        onPress={() => (valid ? onDone() : setSubmitted(true))}
      />
    </>
  );
}

const s = StyleSheet.create({
  headline: { fontFamily: bold, fontSize: 36, lineHeight: 40, letterSpacing: -1.3, color: "white" },
  sheet: {
    backgroundColor: mist,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32,
    flexGrow: 1,
    paddingTop: 26,
  },
  field: {
    minHeight: 55,
    paddingLeft: 14,
    paddingRight: 6,
    borderWidth: 1.5,
    borderColor: "#d9dbea",
    backgroundColor: "#fff",
    borderRadius: 13,
    gap: 10,
  },
  input: { minHeight: 50, fontSize: 16, fontFamily: regular, color: ink, padding: 0 },
  primary: { borderRadius: 14, minHeight: 55, paddingHorizontal: 10 },
  hint: { backgroundColor: "#e9e9fc", padding: 16, borderRadius: 18 },
});
