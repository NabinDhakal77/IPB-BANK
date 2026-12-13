import React, { useState } from "react";
import { View, Text, Switch } from "react-native";
import { useAccount } from "../contexts/AccountContext";
import { Page, ui, plum, IconButton, Tap } from "../components/BankUI";
import AccountCard from "../components/AccountCard";
import AccountSheet from "../components/AccountSheet";
import { Transactions } from "../components/Activity";

export default function CardSettings() {
  const { ledger, money, card, setCard } = useAccount();
  const [panel, open] = useState("");
  const [entry, select] = useState(null);
  const [pin, setPin] = useState(false);
  const purchases = ledger.items.filter((item) => ["Food", "Study", "Travel"].includes(item.type));
  const controls = [
    ["Online payments", "online"],
    ["International use", "international"],
    ["Card alerts", "alerts"],
  ];
  return (
    <Page title="Your card" overlap={95}>
      <AccountCard details={() => open("Account details")} />
      <Text style={ui.muted}>Card changes apply only to this session.</Text>
      <View style={ui.box}>
        {controls.map(([label, key]) => (
          <View key={key} style={[ui.spread, ui.line, { minHeight: 60 }]}>
            <Text style={[ui.name, ui.flex]}>{label}</Text>
            <Switch
              accessibilityLabel={label}
              value={card[key]}
              trackColor={{ true: plum }}
              onValueChange={(value) => setCard((prev) => ({ ...prev, [key]: value }))}
            />
          </View>
        ))}
        <View style={[ui.spread, ui.line, { paddingVertical: 12 }]}>
          <View style={[ui.flex, { gap: 4 }]}>
            <Text style={ui.name}>Spending limit</Text>
            <Text style={ui.copy}>{money(card.limit * 100)}</Text>
          </View>
          {[-500, 500].map((step) => (
            <IconButton
              key={step}
              icon={step > 0 ? "plus" : "minus"}
              color={plum}
              label={step > 0 ? "Raise by €500" : "Lower by €500"}
              style={ui.round}
              onPress={() =>
                setCard((prev) => ({ ...prev, limit: Math.max(0, prev.limit + step) }))
              }
            />
          ))}
        </View>
        <Tap style={[ui.spread, { minHeight: 55 }]} onPress={() => setPin(!pin)}>
          <Text style={ui.link}>{pin ? "Hide" : "Show"} PIN</Text>
          <Text style={ui.name}>{pin ? card.pin : "••••"}</Text>
        </Tap>
        {["Change PIN", "Replace card"].map((label) => (
          <Tap
            key={label}
            style={[ui.row, { minHeight: 50 }]}
            onPress={() => {
              setPin(false);
              open(label);
            }}
          >
            <Text style={ui.link}>{label}</Text>
          </Tap>
        ))}
      </View>
      <Text style={ui.heading}>Recent card purchases</Text>
      <Transactions
        items={purchases.slice(0, 4)}
        select={(item) => {
          select(item);
          open("Transaction details");
        }}
      />
      {!!panel && <AccountSheet panel={panel} entry={entry} close={() => open("")} />}
    </Page>
  );
}
