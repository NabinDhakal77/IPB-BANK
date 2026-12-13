import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, useWindowDimensions } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useAccount } from "../contexts/AccountContext";
import { daysAgo, summarize } from "../utils/ledger";
import { Tap, IconButton, ui, ink, plum, green, muted, bold } from "./BankUI";

const categories = {
  Food: ["coffee", "#fbefdc", "#9a4c13", "#d2984b"],
  Study: ["book-open", "#ebe9ff", "#6448a8", "#887ad4"],
  Travel: ["map-pin", "#e4efff", "#315896", "#6090d7"],
  Housing: ["home", "#e9ebff", plum, "#5649ad"],
  Transfer: ["send", "#fbe7ec", "#ab384a", "#c36e88"],
  Income: ["arrow-down-left", "#def5ec", green],
  Deposit: ["plus", "#def5ec", green],
};

export function shortDate(time) {
  const d = new Date(time);
  if (d.toDateString() === new Date().toDateString()) return "Today";
  if (d.toDateString() === daysAgo(Date.now(), 1).toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function ActivityIcon({ type }) {
  const [icon, backgroundColor, color] = categories[type];
  return (
    <View style={[ui.center, { backgroundColor, width: 42, height: 42, borderRadius: 16 }]}>
      <Feather name={icon} color={color} size={19} />
    </View>
  );
}

export function Transactions({ items, select }) {
  const { money, hidden } = useAccount();
  return (
    <View style={ui.box}>
      {items.map((item, i) => (
        <Tap
          key={item.id}
          onPress={() => select(item)}
          style={[ui.row, s.item, i < items.length - 1 && ui.line]}
        >
          <ActivityIcon type={item.type} />
          <View style={[ui.flex, { gap: 3 }]}>
            <Text style={ui.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={ui.muted}>
              {shortDate(item.time)} · {item.type}
            </Text>
          </View>
          <Text
            adjustsFontSizeToFit
            numberOfLines={1}
            style={[ui.name, { maxWidth: "44%", color: item.cents > 0 ? green : ink }]}
          >
            {item.cents > 0 && !hidden ? "+" : ""}
            {money(item.cents)}
          </Text>
        </Tap>
      ))}
    </View>
  );
}

function Segments({ labels, value, change }) {
  return (
    <View style={[ui.row, s.track]}>
      {labels.map((label) => (
        <Tap
          key={label}
          accessibilityState={{ selected: label === value }}
          onPress={() => change(label)}
          style={[ui.center, ui.flex, s.segment, label === value && { backgroundColor: plum }]}
        >
          <Text style={[ui.link, { color: label === value ? "white" : "#515575" }]}>{label}</Text>
        </Tap>
      ))}
    </View>
  );
}

export function Activity({ select }) {
  const { ledger } = useAccount();
  const [query, search] = useState("");
  const [filter, setFilter] = useState("All");
  const matches = ledger.items.filter(
    (item) =>
      (filter === "All" || (filter === "Money in" ? item.cents > 0 : item.cents < 0)) &&
      (item.name + " " + item.type).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <View style={[ui.row, ui.input, { paddingVertical: 3, paddingRight: 5 }]}>
        <Feather name="search" size={19} color={muted} />
        <TextInput
          value={query}
          onChangeText={search}
          style={[ui.flex, { fontSize: 16, color: ink, minHeight: 44 }]}
          placeholder="Search transactions"
          placeholderTextColor={muted}
          accessibilityLabel="Search transactions"
        />
        {!!query && <IconButton label="Clear search" icon="x" onPress={() => search("")} />}
      </View>
      <Segments labels={["All", "Money in", "Money out"]} value={filter} change={setFilter} />
      {matches.length ? (
        <Transactions items={matches} select={select} />
      ) : (
        <View style={[ui.center, { padding: 24, gap: 12 }]}>
          <Feather name="search" size={32} color={plum} />
          <Text style={ui.heading}>No matching activity</Text>
          <Tap
            style={[ui.center, { minHeight: 44 }]}
            onPress={() => {
              search("");
              setFilter("All");
            }}
          >
            <Text style={ui.link}>Clear search and filters</Text>
          </Tap>
        </View>
      )}
    </>
  );
}

export function Summary({ compact = false }) {
  const { ledger, money, hidden, setTab } = useAccount();
  const { height, width } = useWindowDimensions();
  const short = compact && (height < 740 || width < 360);
  const [period, choose] = useState("7 days");
  const {
    income,
    spent,
    categories: groups,
  } = summarize(ledger.items, period === "7 days" ? 7 : 30);
  const totals = (
    <View style={[ui.row, { paddingVertical: short ? 10 : compact ? 14 : 20, gap: 6 }]}>
      {[
        ["Money in", income, "#8de6ca", "arrow-down-left"],
        ["Money out", spent, "#ffd695", "arrow-up-right"],
      ].map(([label, value, color, icon], i) => (
        <View
          key={label}
          style={[
            ui.flex,
            { gap: 5 },
            { paddingRight: i === 0 ? 14 : 0 },
            i === 1 && {
              borderLeftWidth: 1,
              borderColor: compact ? "#d4d5ed" : "#ffffff35",
              paddingLeft: 14,
            },
          ]}
        >
          <View style={[ui.row, { gap: 4 }]}>
            <Feather name={icon} color={compact ? (i === 0 ? green : plum) : color} size={16} />
            <Text style={[ui.muted, { color: compact ? muted : "#eeedff" }]}>{label}</Text>
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={[ui.heading, !compact && s.light, { fontSize: compact ? 18 : 19 }]}
          >
            {money(value)}
          </Text>
          {compact && !hidden && (
            <View
              style={{
                marginTop: 4,
                height: 4,
                width: "88%",
                borderRadius: 3,
                backgroundColor: "#d8daef",
              }}
            >
              <View
                style={{
                  height: 4,
                  borderRadius: 3,
                  width: (value / Math.max(income, spent, 1)) * 100 + "%",
                  backgroundColor: i === 0 ? "#218474" : plum,
                }}
              />
            </View>
          )}
        </View>
      ))}
    </View>
  );
  if (compact)
    return (
      <Tap
        style={[ui.box, { backgroundColor: "#eeedfd", borderColor: "#dbdaf0" }]}
        onPress={() => setTab("Insights")}
      >
        <View
          style={[ui.spread, ui.line, { borderColor: "#dcdcf0", paddingVertical: short ? 7 : 11 }]}
        >
          <Text style={ui.name}>Last 7 days</Text>
          <Feather name="chevron-right" color={plum} size={18} />
        </View>
        {totals}
      </Tap>
    );
  return (
    <>
      <Segments labels={["7 days", "30 days"]} value={period} change={choose} />
      <View style={[ui.box, s.overview, { paddingTop: 20 }]}>
        <Text style={[ui.muted, s.light]}>Net change in the last {period}</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[s.net, s.light]}>
          {!hidden && income > spent ? "+" : ""}
          {money(income - spent)}
        </Text>
        {totals}
      </View>
      <Text style={ui.heading}>Where your money went</Text>
      <View style={[ui.box, { paddingVertical: 12 }]}>
        {!hidden && spent > 0 && (
          <View style={s.bar}>
            {groups.map(([type, cents]) => (
              <View key={type} style={{ flex: cents, backgroundColor: categories[type][3] }} />
            ))}
          </View>
        )}
        {!spent && <Text style={ui.copy}>No spending during this period.</Text>}
        {groups.map(([type, cents], i) => (
          <View key={type} style={[ui.row, s.item, i < groups.length - 1 && ui.line]}>
            <ActivityIcon type={type} />
            <View style={ui.flex}>
              <Text style={ui.name}>{type}</Text>
              {!hidden && (
                <View style={[ui.row, { gap: 5, marginTop: 3 }]}>
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: categories[type][3],
                    }}
                  />
                  <Text style={ui.muted}>{Math.round((cents * 100) / spent)}%</Text>
                </View>
              )}
            </View>
            <Text style={ui.name}>{money(cents)}</Text>
          </View>
        ))}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  overview: { backgroundColor: "#514997", borderColor: "#514997" },
  light: { color: "white" },
  item: { minHeight: 72, paddingVertical: 12, gap: 10 },
  track: { backgroundColor: "#e4e5f4", borderRadius: 17, padding: 4, gap: 3 },
  segment: { minHeight: 44, borderRadius: 13 },
  net: { fontSize: 34, fontFamily: bold, color: ink, letterSpacing: -1, marginTop: 6 },
  bar: {
    flexDirection: "row",
    height: 15,
    marginVertical: 14,
    borderRadius: 9,
    overflow: "hidden",
    gap: 2,
  },
});
