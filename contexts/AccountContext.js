import React from "react";
import { initialLedger, euros, post } from "../utils/ledger";

const AccountContext = React.createContext(null);
export const useAccount = () => React.useContext(AccountContext);

export function AccountProvider({ children }) {
  const [profile, setProfile] = React.useState({
    fullName: "Cristiano Ronaldo dos Santos Aveiro",
    dateOfBirth: "05/02/1985",
    nationality: "Portuguese",
    gender: "Male",
    phone: "+351 912 345 678",
    alternativeEmail: "cr7@gmail.com",
    street: "Rua da Universidade, 123",
    city: "Bragança",
    postalCode: "5300-253",
    country: "Portugal",
  });
  const [settings, setSettings] = React.useState({
    biometric: true,
    twoFactor: false,
    loginAlerts: true,
    push: true,
    email: true,
    sms: false,
    transactions: true,
    security: true,
    promotions: false,
    statements: true,
    quickAccess: true,
    deepPurple: false,
    language: "English",
    currency: "EUR (€)",
    secondDevice: true,
  });
  const update = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }));
  const names = profile.fullName.trim().split(/\s+/);
  const displayName = names.slice(0, 2).join(" ");
  const [ledger, dispatch] = React.useReducer(post, undefined, initialLedger);
  const [hidden, setHidden] = React.useState(false);
  const [photo, setPhoto] = React.useState(null);
  const [tab, setTab] = React.useState("Home");
  const [lastRead, setLastRead] = React.useState("sample-2");
  const [card, setCard] = React.useState({
    online: true,
    international: false,
    limit: 1000,
    alerts: true,
    ending: "1234",
    pin: "4321",
  });
  const money = (cents) => (hidden ? "••••••" : euros(cents));
  const unread = ledger.items.findIndex((item) => item.id === lastRead);
  return (
    <AccountContext.Provider
      value={{
        profile,
        setProfile,
        displayName,
        settings,
        update,
        ledger,
        dispatch,
        money,
        hidden,
        setHidden,
        photo,
        setPhoto,
        tab,
        setTab,
        unread: settings.transactions ? unread : 0,
        markRead: () => setLastRead(ledger.items[0].id),
        card,
        setCard,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}
