import React, { useContext, useState } from "react";
import {
	StyleSheet,
	View,
	Text,
	TextInput,
	Pressable,
	Dimensions,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	Image,
	Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NavigationContext } from "../NavigationContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { height: SCREEN_HEIGHT } = Dimensions.get("screen");

const APPLEPAY = () => {
	const { goBack, navigate } = useContext(NavigationContext);
	const insets = useSafeAreaInsets();
	const [amount, setAmount] = useState("");

	const handleAmountChange = (text) => {
		// Allow only numbers and a single decimal separator, capped to 2 decimals.
		let cleaned = text.replace(/[^0-9.,]/g, "").replace(/,/g, ".");
		const parts = cleaned.split(".");
		if (parts.length > 1) {
			cleaned = parts[0] + "." + parts.slice(1).join("").replace(/\./g, "");
		}
		const [intPart, decPart] = cleaned.split(".");
		const trimmedInt = (intPart || "").replace(/^0+(?=\d)/, "");
		cleaned = decPart !== undefined ? `${trimmedInt}.${decPart.slice(0, 2)}` : trimmedInt;
		setAmount(cleaned);
	};

	const handleApplePay = () => {
		Alert.alert(
			"Account Created Successfully",
			"Your account has been created successfully. Please wait 24 hours for activation. You can login again after the activation period.",
			[
				{
					text: "OK",
					onPress: () => navigate("Welcome"),
					style: "default"
				}
			],
			{ cancelable: false }
		);
	};

	return (
		<KeyboardAvoidingView
			style={styles.container}
			behavior={Platform.OS === "ios" ? "padding" : undefined}
		>
			<LinearGradient
				style={[styles.header, { paddingTop: insets.top }]}
				locations={[0, 1]}
				colors={["#8B117A", "#48083F"]}
			>
				<View style={styles.headerContent}>
					<Pressable style={styles.backButton} onPress={goBack}>
						<Image
							style={styles.backIcon}
							resizeMode="contain"
							source={require("../assets/image-38.png")}
						/>
					</Pressable>
					<Text style={styles.headerTitle}>Apple Pay</Text>
				</View>
			</LinearGradient>

			<ScrollView
				contentContainerStyle={styles.scrollContent}
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
			>
				<LinearGradient
					style={styles.card}
					locations={[0, 1]}
					colors={["#ffffff", "#f9fafb"]}
				>
					<Image
						style={styles.logo}
						resizeMode="contain"
						source={require("../assets/image-37.png")}
					/>

					<Text style={styles.instructions}>Add money using your Apple Pay</Text>

					<View style={styles.inputSection}>
						<Text style={styles.sectionSubtitle}>
							Enter the amount you want to deposit (minimum €5):
						</Text>
						<TextInput
							style={styles.amountInput}
							value={amount}
							onChangeText={handleAmountChange}
							keyboardType="decimal-pad"
							placeholder="€5"
							placeholderTextColor="#717182"
						/>
					</View>

					<Pressable style={styles.button} onPress={handleApplePay}>
						<LinearGradient
							style={styles.buttonGradient}
							locations={[0, 1]}
							colors={["#ffb900", "#fe9a00"]}
						>
							<Image
								style={styles.applePayButtonIcon}
								resizeMode="contain"
								source={require("../assets/image-37.png")}
							/>
						</LinearGradient>
					</Pressable>

					<Text style={styles.securityNote}>
						(ⓘ) Your deposit is secure and will be added to your student balance.
					</Text>
				</LinearGradient>
			</ScrollView>
		</KeyboardAvoidingView>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#f3f4f6",
	},
	header: {
		width: "100%",
		paddingBottom: 20,
	},
	headerContent: {
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 20,
		paddingVertical: 15,
		gap: 15,
	},
	backButton: {
		width: 40,
		height: 40,
		justifyContent: "center",
		alignItems: "center",
	},
	backIcon: {
		width: 32,
		height: 32,
	},
	headerTitle: {
		flex: 1,
		fontSize: 20,
		fontFamily: "Inter-Bold",
		fontWeight: "700",
		color: "#fff",
	},
	scrollContent: {
		padding: 20,
		paddingBottom: 32,
	},
	card: {
		width: "100%",
		borderRadius: 24,
		paddingHorizontal: 28,
		paddingVertical: 32,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.08,
		shadowRadius: 20,
		elevation: 6,
		minHeight: SCREEN_HEIGHT * 0.35,
	},
	logo: {
		width: 90,
		height: 44,
		marginBottom: 22,
	},
	instructions: {
		fontSize: 16,
		fontFamily: "Arimo-Bold",
		fontWeight: "700",
		color: "#000",
		textAlign: "center",
		marginBottom: 14,
	},
	inputSection: {
		width: "100%",
		marginBottom: 28,
	},
	sectionSubtitle: {
		fontSize: 14,
		fontFamily: "Inter-Regular",
		color: "#a8367a",
		marginBottom: 10,
	},
	amountInput: {
		width: "100%",
		height: 55,
		backgroundColor: "#e5e5e5",
		borderRadius: 10,
		paddingHorizontal: 15,
		fontSize: 16,
		fontFamily: "Arimo-Regular",
		color: "#000",
		textAlign: "center",
		elevation: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.12,
		shadowRadius: 8,
	},
	button: {
		width: 220,
		height: 56,
		marginBottom: 24,
	},
	buttonGradient: {
		flex: 1,
		borderRadius: 14,
		justifyContent: "center",
		alignItems: "center",
		elevation: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.12,
		shadowRadius: 8,
	},
	applePayButtonIcon: {
		width: 110,
		height: 44,
	},
	securityNote: {
		fontSize: 14,
		fontFamily: "Inter-Regular",
		color: "#4a5565",
		textAlign: "center",
		paddingHorizontal: 20,
	},
});

export default APPLEPAY;
