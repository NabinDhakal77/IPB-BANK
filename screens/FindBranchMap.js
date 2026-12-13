import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { Page, ui, plum, muted, IconButton } from "../components/BankUI";
import { Group, Row } from "../components/SettingsUI";
import MapView, { Marker } from "../components/BranchMap";

const branches = [
  { name: "Bragança", latitude: 41.797, longitude: -6.768 },
  { name: "Mirandela", latitude: 41.486, longitude: -7.186 },
  { name: "Porto", latitude: 41.15, longitude: -8.61 },
];
const normalise = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export default function FindBranchMap() {
  const [selected, select] = useState(branches[0]);
  const [query, search] = useState("");
  const matches = branches.filter((item) => normalise(item.name).includes(normalise(query)));
  const current = matches.includes(selected) ? selected : matches[0];
  return (
    <Page title="Branch map" overlap={44}>
      <View style={[ui.input, ui.row, { paddingVertical: 3, paddingRight: 6 }]}>
        <Feather name="search" color={plum} size={19} />
        <TextInput
          accessibilityLabel="Search cities"
          placeholder="Search by city"
          placeholderTextColor={muted}
          style={[ui.flex, { minHeight: 44, fontSize: 16 }]}
          value={query}
          onChangeText={search}
        />
        {!!query && <IconButton label="Clear search" icon="x" onPress={() => search("")} />}
      </View>
      {current ? (
        <>
          <View style={[ui.box, { paddingHorizontal: 0, overflow: "hidden" }]}>
            <MapView
              key={current.name}
              style={{ height: 245, width: "100%" }}
              initialRegion={{
                latitude: current.latitude,
                longitude: current.longitude,
                latitudeDelta: 0.018,
                longitudeDelta: 0.018,
              }}
            >
              <Marker
                coordinate={{ latitude: current.latitude, longitude: current.longitude }}
                title={current.name}
                pinColor={plum}
              />
            </MapView>
            <View style={{ padding: 16, gap: 5 }}>
              <Text style={ui.heading}>{current.name}</Text>
              <Text style={ui.muted}>
                Illustrative locations only. These pins do not represent real branches.
              </Text>
            </View>
          </View>
          <Group title="Explore by city">
            {matches.map((branch) => (
              <Row
                key={branch.name}
                title={branch.name}
                icon={branch === current ? "check-circle" : "map-pin"}
                tone={branch === current ? 2 : 0}
                onPress={() => {
                  select(branch);
                  search("");
                }}
              />
            ))}
          </Group>
        </>
      ) : (
        <Text style={ui.copy}>No cities found. Try Bragança, Mirandela or Porto.</Text>
      )}
    </Page>
  );
}
