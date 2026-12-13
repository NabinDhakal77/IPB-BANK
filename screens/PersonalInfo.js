import React, { useState } from "react";
import { View, Text } from "react-native";
import { Page, ui, Avatar, CTA } from "../components/BankUI";
import { Group, Highlight } from "../components/SettingsUI";
import { Field, Link, Notice, validEmail } from "../components/AuthUI";
import { useAccount } from "../contexts/AccountContext";

const sections = [
  [
    "Personal details",
    [
      ["Full name", "fullName", "user"],
      ["Student ID", null, null, "A53547"],
      ["Tax ID (NIF)", null, null, "219283650"],
      ["Date of birth", "dateOfBirth", "calendar"],
      ["Nationality", "nationality", "flag"],
      ["Gender", "gender", "user"],
    ],
  ],
  [
    "Contact information",
    [
      ["IPB email", null, null, "cristiano.ronaldo@ipb.pt"],
      ["Phone number", "phone", "phone"],
      ["Alternative email", "alternativeEmail", "mail"],
    ],
  ],
  [
    "Address",
    [
      ["Street", "street", "home"],
      ["City", "city", "map-pin"],
      ["Postal code", "postalCode", "hash"],
      ["Country", "country", "globe"],
    ],
  ],
  [
    "Academic details",
    [
      ["Course", null, null, "Licenciatura em Engenharia Informática"],
      ["Faculty", null, null, "Escola Superior de Tecnologia e Gestão"],
      ["Enrolment year", null, null, "2023/2024"],
      ["Student type", null, null, "Full-time student"],
      ["Status", null, null, "Active"],
    ],
  ],
  [
    "Banking details",
    [
      ["IBAN", null, null, "PT50 0001 4265 1274 8765 9812 7"],
      ["Account type", null, null, "Student account"],
      ["Card number", null, null, "card"],
      ["Card expiry", null, null, "12/28"],
      ["Opened", null, null, "15/09/2023"],
    ],
  ],
];

export default function PersonalInfo() {
  const { profile, setProfile, displayName, card } = useAccount();
  const [editing, edit] = useState(null);
  const [draft, setDraft] = useState({});
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  function save() {
    if (!draft.fullName.trim()) return setError("Enter a name.");
    if (draft.alternativeEmail.trim() && !validEmail(draft.alternativeEmail))
      return setError("Enter a valid alternative email.");
    setProfile({ ...draft, fullName: draft.fullName.trim() });
    setSaved(editing + " saved for this session.");
    edit(null);
  }
  return (
    <Page scrollKey={editing||"overview"} title="Personal info" overlap={48}>
      <Highlight title={displayName} detail="Student · A53547">
        <Avatar size={58} />
      </Highlight>
      {!!saved && (
        <Text accessibilityLiveRegion="polite" style={ui.link}>
          {saved}
        </Text>
      )}
      {sections
        .filter(([name]) => !editing || name === editing)
        .map(([name, fields]) => (
          <View key={name} style={{ gap: 8 }}>
            <View style={ui.spread}>
              <Text style={[ui.heading, ui.flex]}>{name}</Text>
              {!editing && fields.some(([, key]) => key) && (
                <Link
                  label="Edit"
                  icon="edit-2"
                  onPress={() => {
                    edit(name);
                    setDraft(profile);
                    setError("");
                    setSaved("");
                  }}
                />
              )}
            </View>
            {editing ? (
              <>
                <Text style={ui.muted}>Use test details only. Changes last until sign-out.</Text>
                {fields
                  .filter(([, key]) => key)
                  .map(([label, key, icon]) => (
                    <Field
                      key={key}
                      icon={icon}
                      label={label}
                      value={draft[key]}
                      keyboardType={
                        key === "phone"
                          ? "phone-pad"
                          : key === "alternativeEmail"
                            ? "email-address"
                            : "default"
                      }
                      onChangeText={(value) => setDraft((prev) => ({ ...prev, [key]: value }))}
                    />
                  ))}
                {!!error && <Notice>{error}</Notice>}
                <CTA label="Save changes" onPress={save} />
                <Link label="Cancel" onPress={() => edit(null)} />
              </>
            ) : (
              <Group>
                {fields.map(([label, key, , value]) => (
                  <View key={label} style={{ paddingVertical: 12, gap: 3 }}>
                    <Text style={ui.muted}>{label}</Text>
                    <Text selectable style={ui.name}>
                      {key ? profile[key] || "—" : value === "card" ? "•••• " + card.ending : value}
                    </Text>
                  </View>
                ))}
              </Group>
            )}
          </View>
        ))}
    </Page>
  );
}
