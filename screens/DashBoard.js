import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { usePagerNavigation } from "../contexts/PagerContext";
import { useAccount } from "../contexts/AccountContext";
import {
  Avatar,
  BottomBar,
  IconButton,
  Page,
  PrivacyButton,
  Tap,
  ui,
  ink,
  plum,
  bold,
} from "../components/BankUI";
import { Activity, Summary, Transactions } from "../components/Activity";
import AccountCard from "../components/AccountCard";
import AccountSheet from "../components/AccountSheet";

const actions = [
  ["Transfer", "send"],
  ["Deposit", "plus-circle"],
  ["Card", "credit-card"],
  ["Help", "help-circle"],
];

function Greeting() {
  const { unread, displayName } = useAccount();
  const { goToScreen } = usePagerNavigation();
  const hour = new Date().getHours();
  return (
    <>
      <Tap
        style={{ borderRadius: 26, padding: 2, backgroundColor: "#ffffff70" }}
        label="Profile and sign out"
        onPress={() => goToScreen("LOGOUT")}
      >
        <Avatar />
      </Tap>
      <View style={ui.flex}>
        <Text style={[ui.muted, { color: "#efefff" }]}>
          Good {hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening"},
        </Text>
        <Text style={[ui.title, { color: "white" }]} numberOfLines={1}>
          {displayName.split(" ")[0]}
        </Text>
      </View>
      <IconButton
        style={ui.glass}
        color="white"
        icon="bell"
        label={"Notifications, " + unread + " unread"}
        onPress={() => goToScreen("Notification")}
      >
        {unread > 0 && <View style={s.dot} />}
      </IconButton>
    </>
  );
}

function Home({ open, select }) {
  const { ledger, setTab, settings } = useAccount();
  const [expanded, setExpanded] = useState(false);
  const { goToScreen } = usePagerNavigation();
  return (
    <>
      <AccountCard details={() => open("Account details")} />
      {!settings.quickAccess && (
        <Tap style={[ui.box, ui.center, { minHeight: 48 }]} onPress={() => setExpanded(!expanded)}>
          <Text style={ui.link}>{expanded ? "Hide actions" : "Show actions"}</Text>
        </Tap>
      )}
      {(settings.quickAccess || expanded) && (
        <View style={[ui.row, { gap: 4 }]}>
          {actions.map(([label, icon]) => (
            <Tap
              key={label}
              style={[ui.center, ui.flex, { gap: 8, paddingVertical: 3 }]}
              onPress={() => (label === "Card" ? goToScreen("CardSettings") : open(label))}
            >
              <View style={[ui.center, s.tile, label === "Transfer" && { backgroundColor: plum }]}>
                <Feather name={icon} size={22} color={label === "Transfer" ? "white" : plum} />
              </View>
              <Text style={s.action}>{label}</Text>
            </Tap>
          ))}
        </View>
      )}
      <Summary compact />
      <View style={{ gap: 3 }}>
        <View style={ui.spread}>
          <Text style={ui.heading}>Recent activity</Text>
          <Tap style={[ui.center, { minHeight: 44 }]} onPress={() => setTab("Activity")}>
            <Text style={ui.link}>See all</Text>
          </Tap>
        </View>
        <Transactions items={ledger.items.slice(0, 4)} select={select} />
      </View>
      <Text style={[ui.muted, { textAlign: "center" }]}>Activity resets on sign-out.</Text>
    </>
  );
}

export default function DashBoard() {
  const { tab } = useAccount();
  const [panel, open] = useState("");
  const [entry, setEntry] = useState(null);
  function select(item) {
    setEntry(item);
    open("Transaction details");
  }
  return (
    <>
      <Page
        title={tab === "Home" ? null : tab}
        back={false}
        scrollKey={tab}
        overlap={tab === "Home" ? 95 : 26}
        header={tab === "Home" ? <Greeting /> : null}
        action={<PrivacyButton light />}
        footer={<BottomBar />}
      >
        {tab === "Home" && <Home open={open} select={select} />}
        {tab === "Activity" && <Activity select={select} />}
        {tab === "Insights" && <Summary />}
      </Page>
      {!!panel && <AccountSheet panel={panel} entry={entry} close={() => open("")} />}
    </>
  );
}

const s = StyleSheet.create({
  dot: {
    width: 10,
    height: 10,
    borderRadius: 6,
    backgroundColor: "#ffce80",
    borderWidth: 1.5,
    borderColor: "white",
    position: "absolute",
    top: 9,
    right: 10,
  },
  tile: { width: 54, height: 54, borderRadius: 16, backgroundColor: "#e7e5fc" },
  action: { fontFamily: bold, fontSize: 13, color: ink, letterSpacing: -0.25 },
});
