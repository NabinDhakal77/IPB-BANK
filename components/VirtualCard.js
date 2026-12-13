import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Clipboard, Image } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const DUMMY_CARD = {
  number: "1234 5678 9012 3456",
  name: "CRISTIANO RONALDO",
  expiry: "12/28",
  cvv: "123",
};

const VirtualCard = () => {

  const [showDetails, setShowDetails] = useState(false);
  const [frozen, setFrozen] = useState(false);

  const handleShowDetails = () => setShowDetails((v) => !v);
  const handleFreeze = () => setFrozen((v) => !v);
  const handleCopy = (text) => {
    Clipboard.setString(text);
    alert("Copied to clipboard!");
  };

  return (
    <View style={styles.cardContainer}>
      <LinearGradient
        colors={["#FFB347", "#FFCC33", "#FF9800"]} // orange-yellow gradient like reference
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.cardIPB, {overflow: 'hidden'}]}
      >
        <Image source={require('../assets/cr7.png')} style={{position: 'absolute', right: 0, bottom: 0, width: 220, height: 220, opacity: 0.32, resizeMode: 'contain'}} />
        <View style={styles.cardTopRow}>
          <Image source={require('../assets/black_logo.png')} style={styles.logoModern} resizeMode="contain" />
          <Text style={styles.bankNameModern}>IPB BANK</Text>
        </View>
        <View style={styles.chipRow}>
          <Image source={require('../assets/chip.png')} style={{width: 40, height: 28}} resizeMode="contain" />
        </View>
        <Text style={[styles.cardNumberModern, {
          color: '#fff',
          fontWeight: 'bold',
          fontSize: 24,
          letterSpacing: 2.5,
          textShadowColor: '#000',
          textShadowOffset: {width: 0, height: 2},
          textShadowRadius: 4,
        }]}> 
          {showDetails ? DUMMY_CARD.number : "**** **** **** " + DUMMY_CARD.number.slice(-4)}
        </Text>
        <Text style={[styles.cardHolderModern, {color: '#222', textShadowColor: '#FF9800', textShadowOffset: {width: 0, height: 1}, textShadowRadius: 2}]}>{DUMMY_CARD.name}</Text>
        <View style={styles.cardBottomRow}>
          <Text style={styles.cardLabelModern}>EXP <Text style={styles.cardValueModern}>{showDetails ? DUMMY_CARD.expiry : "**/**"}</Text></Text>
          <Text style={styles.cardLabelModern}>CVV <Text style={styles.cardValueModern}>{showDetails ? DUMMY_CARD.cvv : "***"}</Text></Text>
          <Image source={require('../assets/visa.png')} style={{width: 48, height: 16}} resizeMode="contain" />
        </View>
        {frozen && (
          <View style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(255,255,255,0.55)',
            zIndex: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Ionicons name="lock-closed" size={48} color="#8B117A" style={{opacity: 0.7}} />
          </View>
        )}
      </LinearGradient>
      <View style={styles.actionsRowBelow}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleShowDetails}>
          <View style={styles.actionIconBgIPB}>
            <Ionicons name={showDetails ? "eye-off" : "eye"} size={26} color="#8B117A" />
          </View>
          <Text style={styles.actionLabelIPB}>{showDetails ? "Hide Details" : "Show Details"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleFreeze}>
          <View style={styles.actionIconBgIPB}>
            <Ionicons name={frozen ? "lock-closed" : "lock-open"} size={26} color="#8B117A" />
          </View>
          <Text style={styles.actionLabelIPB}>{frozen ? "Unfreeze Card" : "Freeze Card"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => handleCopy(DUMMY_CARD.number)}>
          <View style={styles.actionIconBgIPB}>
            <Ionicons name="copy" size={26} color="#8B117A" />
          </View>
          <Text style={styles.actionLabelIPB}>Copy Number</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingVertical: 32,
  },
  cardIPB: {
    width: 320,
    height: 190,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#8B117A',
    padding: 20,
    shadowColor: '#8B117A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
    actionsRowBelow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 18,
      marginBottom: 8,
      paddingHorizontal: 8,
      width: 320,
      alignSelf: 'center',
    },
    actionIconBgIPB: {
      backgroundColor: '#fff',
      borderRadius: 20,
      padding: 6,
      marginBottom: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.10,
      shadowRadius: 2,
      elevation: 2,
    },
    actionLabelIPB: {
      color: '#8B117A',
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: 2,
      letterSpacing: 0.2,
    },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoModern: {
    width: 38,
    height: 28,
    marginRight: 10,
  },
  bankNameModern: {
    color: '#8B117A',
    fontWeight: '600',
    fontSize: 16,
    letterSpacing: 1,
  },
  cardNumberModern: {
    color: '#222',
    fontSize: 20,
    fontWeight: '500',
    letterSpacing: 2,
    marginBottom: 10,
    marginTop: 8,
  },
  cardHolderModern: {
    color: '#444',
    fontWeight: '500',
    fontSize: 14,
    marginBottom: 8,
    marginTop: 2,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cardLabelModern: {
    color: '#8B117A',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 8,
  },
  cardValueModern: {
    color: '#444',
    fontWeight: '500',
    fontSize: 13,
  },
  logoRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 2,
  },
  logo: {
    width: 48,
    height: 32,
    marginBottom: 2,
  },
  frozenCard: {
    backgroundColor: "#aaa",
  },
  bankName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  cardNumber: {
    color: "#fff",
    fontSize: 22,
    letterSpacing: 2,
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  label: {
    color: "#eee",
    fontSize: 10,
  },
  value: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  actionsRowFixed: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12,
    paddingHorizontal: 24,
    zIndex: 2,
  },
  actionBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  actionIconBg: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    marginBottom: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 2,
  },
  actionLabel: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
  actionLabelColored: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 2,
    textShadowColor: '#222',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    letterSpacing: 0.2,
  },

});

export default VirtualCard;
