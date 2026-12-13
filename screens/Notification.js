import React from "react";
import { View, Text } from "react-native";
import { usePagerNavigation } from "../contexts/PagerContext";
import { useAccount } from "../contexts/AccountContext";
import { IconButton, Page, Tap, ui, plum } from "../components/BankUI";
import { ActivityIcon, shortDate } from "../components/Activity";

export default function Notification() {
  const { goToScreen } = usePagerNavigation();
  const { ledger, money, unread, markRead } = useAccount();
  return (
    <Page
      title="Notifications"
      action={
        <IconButton
          icon="settings"
          label="Notification settings"
          style={ui.glass}
          color="white"
          onPress={() => goToScreen("NotificationSettings")}
        />
      }
    >
      <View style={ui.spread}>
        <Text style={ui.muted}>{unread ? unread + " unread" : "You're all caught up"}</Text>
        <Tap disabled={!unread} style={[ui.center, { minHeight: 44 }]} onPress={markRead}>
          <Text style={ui.link}>Mark all read</Text>
        </Tap>
      </View>
      <View style={ui.box}>
        {ledger.items.map((item, i) => (
          <View
            key={item.id}
            style={[ui.row, { paddingVertical: 16 }, i < ledger.items.length - 1 && ui.line]}
          >
            <ActivityIcon type={item.type} />
            <View style={[ui.flex, { gap: 4 }]}>
              <Text style={ui.name}>{item.cents > 0 ? "Money received" : "Payment made"}</Text>
              <Text style={ui.copy}>
                {item.name} · {money(item.cents)}
              </Text>
              <Text style={ui.muted}>{shortDate(item.time)}</Text>
            </View>
            {i < unread && (
              <View
                accessibilityLabel="Unread"
                style={{ width: 9, height: 9, backgroundColor: plum, borderRadius: 5 }}
              />
            )}
          </View>
        ))}
      </View>
    </Page>
  );
}
