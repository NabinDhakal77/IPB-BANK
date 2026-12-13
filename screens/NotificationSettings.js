import React from "react";
import { Page } from "../components/BankUI";
import { Group, Row, Highlight } from "../components/SettingsUI";
import { useAccount } from "../contexts/AccountContext";

export default function NotificationSettings() {
  const { settings } = useAccount();
  const channels = ["push", "email", "sms"].filter((key) => settings[key]).length;
  return (
    <Page title="Notifications" overlap={48}>
      <Highlight
        icon="bell"
        title={channels + " of 3 channels on"}
        detail="No emails, texts or push messages are sent."
      />
      <Group title="Delivery channels">
        <Row icon="bell" title="Push notifications" setting="push" />
        <Row icon="mail" title="Email" setting="email" tone={3} />
        <Row icon="message-square" title="SMS" setting="sms" tone={2} />
      </Group>
      <Group title="Alert types">
        <Row
          icon="repeat"
          title="Transactions"
          detail="Show new activity on the home bell"
          setting="transactions"
          tone={3}
        />
        <Row
          icon="shield"
          title="Security alerts"
          detail="Sign-ins and unusual activity"
          setting="security"
          tone={2}
        />
        <Row icon="gift" title="Offers and promotions" setting="promotions" tone={4} />
        <Row icon="file-text" title="Monthly statements" setting="statements" tone={1} />
      </Group>
    </Page>
  );
}
