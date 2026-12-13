import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Modal,
  Platform,
  TextInput,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Share,
  Keyboard,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import { useAccount } from "../contexts/AccountContext";
import { euros, parseAmount } from "../utils/ledger";
import { ui, CTA, Tap, IconButton, green, muted, ink, bold, mist } from "./BankUI";
import { ActivityIcon } from "./Activity";

export default function AccountSheet({ panel, entry, close }) {
  const { ledger, money, dispatch, hidden, card, setCard } = useAccount();
  const account = "IPB Bank · Offline student account · Card ending " + card.ending;
  const [updated, setUpdated] = useState(false);
  const replaceCard = panel === "Replace card";
  function updateCard() {
    setCard((current) => ({
      ...current,
      pin: current.pin === "4321" ? "7062" : "4321",
      ending: replaceCard ? (current.ending === "1234" ? "6089" : "1234") : current.ending,
    }));
    setUpdated(true);
  }
  const { top, bottom } = useSafeAreaInsets();
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [review, setReview] = useState(false);
  const [receipt, setReceipt] = useState(entry);
  const [completed, setCompleted] = useState(false);
  const [shareError, setShareError] = useState(false);
  const posted = useRef(false);
  const sending = panel === "Transfer";
  const payment = sending || panel === "Deposit";
  const cents = parseAmount(amount);
  const delta = sending ? -cents : cents;
  const error = !cents
    ? "Enter a positive amount with up to two decimal places."
    : sending && cents > ledger.balance
      ? "This exceeds your available balance."
      : sending && !recipient.trim()
        ? "Enter a recipient name."
        : "";
  const title = completed ? "Completed" : review ? "Review " + panel.toLowerCase() : panel;

  function confirm() {
    if (error || posted.current) return;
    Keyboard.dismiss();
    if (!review) return setReview(true);
    posted.current = true;
    const time = Date.now();
    const item = {
      id: time,
      time,
      name: sending ? recipient.trim() : "Deposit",
      type: panel,
      cents: delta,
    };
    dispatch(item);
    setReceipt(item);
    setCompleted(true);
  }

  return (
    <Modal visible transparent animationType="slide" onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={[s.overlay, { paddingTop: top + 18 }]}
      >
        <Tap style={StyleSheet.absoluteFill} label="Dismiss" onPress={close} />
        <ScrollView
          key={title}
          style={s.sheet}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[ui.body, { paddingBottom: bottom + 24 }]}
        >
          <View style={ui.row}>
            <Text style={[ui.title, ui.flex]}>{title}</Text>
            <IconButton label="Close" icon="x" style={ui.round} onPress={close} />
          </View>
          {(replaceCard || panel === "Change PIN") && (
            <>
              <Text style={ui.copy}>
                {updated
                  ? replaceCard
                    ? "Your card now ends in " + card.ending + "."
                    : "Your PIN has changed. Use Show PIN to view it."
                  : replaceCard
                    ? "Switch to a different card and PIN for this session. No physical card will be ordered."
                    : "Assign a different PIN for this session. You can view it in your card settings."}
              </Text>
              <CTA
                label={updated ? "Done" : "Confirm change"}
                onPress={updated ? close : updateCard}
              />
            </>
          )}
          {panel === "Help" && (
            <>
              <Text style={ui.name}>How do transfers work?</Text>
              <Text style={ui.copy}>
                Choose Transfer, enter a name and amount, then review the balance before confirming.
                Transfers stay on this device.
              </Text>
              <Text style={ui.name}>Where are my receipts?</Text>
              <Text style={ui.copy}>
                Open Activity and tap a transaction. Sign out from Profile to clear your session.
              </Text>
              <CTA label="Got it" onPress={close} />
            </>
          )}
          {panel === "Account details" && (
            <>
              <Text selectable style={ui.copy}>
                {account}
              </Text>
              <Text style={ui.muted}>
                Only the masked account description above will be shared.
              </Text>
              {shareError && (
                <Text style={ui.copy}>
                  Sharing is unavailable. Select the account description to copy it.
                </Text>
              )}
              <CTA
                label="Share account details"
                onPress={() => Share.share({ message: account }).catch(() => setShareError(true))}
              />
            </>
          )}
          {(completed || panel === "Transaction details") && receipt && (
            <>
              <View style={[ui.center, { gap: 10 }]}>
                {completed ? (
                  <Feather name="check-circle" size={44} color={green} />
                ) : (
                  <ActivityIcon type={receipt.type} />
                )}
                <Text style={ui.heading}>{receipt.name}</Text>
                <Text style={s.total}>{money(receipt.cents)}</Text>
                <Text style={ui.muted}>
                  {receipt.type} · {new Date(receipt.time).toLocaleDateString("en-GB")}
                </Text>
              </View>
              <Text style={ui.muted}>Offline receipt · No money moved</Text>
              <CTA label="Done" onPress={close} />
            </>
          )}
          {payment && !completed && (
            <>
              <Text style={ui.muted}>Offline transaction · No real money moves</Text>
              {review ? (
                <>
                  <Text style={s.total}>{euros(cents)}</Text>
                  <Text style={ui.copy}>
                    To {sending ? recipient.trim() : "your student account"}
                  </Text>
                  <View style={[ui.box, { gap: 12, paddingVertical: 16 }]}>
                    <Text style={ui.muted}>Available now · {money(ledger.balance)}</Text>
                    <Text style={ui.name}>New balance · {money(ledger.balance + delta)}</Text>
                  </View>
                  <CTA label="Edit" secondary onPress={() => setReview(false)} />
                </>
              ) : (
                <>
                  {sending && (
                    <TextInput
                      style={ui.input}
                      placeholder="Recipient name"
                      accessibilityLabel="Recipient name"
                      placeholderTextColor={muted}
                      maxLength={60}
                      value={recipient}
                      onChangeText={setRecipient}
                    />
                  )}
                  <Text style={ui.name}>Amount in euros</Text>
                  <TextInput
                    style={[ui.input, s.total]}
                    value={amount}
                    onChangeText={setAmount}
                    placeholder="0,00"
                    accessibilityLabel="Amount in euros"
                    placeholderTextColor={muted}
                    keyboardType="decimal-pad"
                  />
                  <View style={ui.row}>
                    {[10, 25, 50, 100].map((value) => (
                      <Tap
                        key={value}
                        onPress={() => setAmount(String(value))}
                        style={[
                          ui.flex,
                          ui.center,
                          { minHeight: 44, borderRadius: 14, backgroundColor: "#e5e5fb" },
                        ]}
                      >
                        <Text style={ui.link}>€{value}</Text>
                      </Tap>
                    ))}
                  </View>
                  {!hidden && <Text style={ui.muted}>Available · {money(ledger.balance)}</Text>}
                  {!!amount && !!error && (
                    <Text accessibilityLiveRegion="polite" style={{ color: "#a12b42" }}>
                      {error}
                    </Text>
                  )}
                </>
              )}
              <CTA
                label={review ? "Confirm " + panel.toLowerCase() : "Review"}
                disabled={!!error}
                onPress={confirm}
              />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end", backgroundColor: "#1b203877" },
  sheet: {
    width: "100%",
    maxWidth: 550,
    alignSelf: "center",
    flexGrow: 0,
    backgroundColor: mist,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  total: { fontFamily: bold, fontSize: 30, color: ink, letterSpacing: -1 },
});
