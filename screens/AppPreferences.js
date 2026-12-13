import React, { useState } from "react";
import { Text, View } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { Page, Tap, ui, plum } from "../components/BankUI";
import { Group, Row, Highlight } from "../components/SettingsUI";
import { useAccount } from "../contexts/AccountContext";
import { usePagerNavigation } from "../contexts/PagerContext";

function Choice({ title, icon, setting, options, tone }) {
  const [open, setOpen] = useState(false);
  const { settings, update } = useAccount();
  return (
    <View>
      <Row
        title={title}
        icon={icon}
        tone={tone}
        detail={settings[setting]}
        onPress={() => setOpen(!open)}
        expanded={open}
      />
      {open &&
        options.map((option) => (
          <Tap
            key={option}
            accessibilityRole="radio"
            accessibilityState={{ checked: settings[setting] === option }}
            style={[ui.spread, { minHeight: 46, paddingLeft: 12 }]}
            onPress={() => {
              update(setting, option);
              setOpen(false);
            }}
          >
            <Text style={ui.copy}>{option}</Text>
            {settings[setting] === option && <Feather name="check" size={18} color={plum} />}
          </Tap>
        ))}
    </View>
  );
}
export default function AppPreferences() {
  const { hidden, setHidden } = useAccount();
  const { goToScreen } = usePagerNavigation();
  return (
    <Page title="App preferences" overlap={48}>
      <Highlight
        icon="sliders"
        title="Your home screen"
        detail="Customise your view for this session."
      />
      <Group title="Display">
        <Row
          icon="moon"
          title="Deep purple"
          detail="Darker headers and navigation"
          setting="deepPurple"
        />
        <Row
          icon="eye-off"
          title="Hide amounts"
          detail="Balance and transaction values"
          value={hidden}
          onChange={setHidden}
          tone={3}
        />
        <Row
          icon="zap"
          title="Quick shortcuts"
          detail="Expand actions on Home"
          setting="quickAccess"
          tone={1}
        />
      </Group>
      <Group title="Regional preferences">
        <Choice
          icon="globe"
          title="Language"
          setting="language"
          options={["English", "Português", "नेपाली", "Español"]}
        />
        <Choice
          icon="dollar-sign"
          title="Currency"
          setting="currency"
          tone={2}
          options={["EUR (€)", "USD ($)", "NPR (₨)", "GBP (£)"]}
        />
      </Group>
      <Text style={ui.muted}>
        The interface currently uses English and balances are shown in euros.
      </Text>
      <Group title="About">
        <Row title="IPB Bank" detail="Version 1.0.0" icon="info" tone={3} />
        <Row
          title="Terms and conditions"
          icon="file-text"
          onPress={() => goToScreen("TermsConditions")}
        />
      </Group>
    </Page>
  );
}
