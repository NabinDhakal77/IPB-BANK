import * as React from "react";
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
	Alert,
} from "react-native";
import { Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NavigationContext } from "../NavigationContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("screen");

const MBWAY = () => {
	const { goBack, navigate } = React.useContext(NavigationContext);
	const insets = useSafeAreaInsets();
	const [phoneDigits, setPhoneDigits] = React.useState("");
	const [amount, setAmount] = React.useState("");

	const handleAmountChange = (t) => {
		let cleaned = t.replace(/[^0-9.]/g, "");
		const parts = cleaned.split(".");
		if (parts.length > 2) {
			cleaned = parts[0] + "." + parts.slice(1).join("");
		}
		if (parts.length >= 2) {
			cleaned = parts[0].slice(0, 5) + "." + parts[1].slice(0, 2);
		} else {
			cleaned = cleaned.slice(0, 5);
		}
		setAmount(cleaned);
	};

	const handleDeposit = () => {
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
					<Text style={styles.headerTitle}>MB WAY</Text>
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
						source={require("../assets/image-28.png")}
					/>

					{/* Mobile Number Section */}
					<View style={styles.inputSection}>
						<Text style={styles.sectionTitle}>Mobile Number</Text>
						<Text style={styles.sectionSubtitle}>Enter your MB WAY number:</Text>
						<View style={styles.phoneInputWrapper}>
							<Text style={styles.phonePrefix}>+351 9</Text>
							<TextInput
								style={styles.phoneInput}
								value={phoneDigits}
								onChangeText={(t) =>
									setPhoneDigits(t.replace(/[^0-9]/g, "").slice(0, 8))
								}
								keyboardType="number-pad"
								placeholder="XXXXXXXX"
								placeholderTextColor="#717182"
								maxLength={8}
							/>
						</View>
					</View>

					{/* Amount Section */}
					<View style={styles.inputSection}>
						<Text style={styles.sectionTitle}>Amount</Text>
						<Text style={styles.sectionSubtitle}>Set the amount to deposit:</Text>
						<View style={styles.amountInputWrapper}>
							<Text style={styles.amountPrefix}>€</Text>
							<TextInput
								style={styles.amountInput}
								value={amount}
								onChangeText={handleAmountChange}
								keyboardType="decimal-pad"
								placeholder="0.00"
								placeholderTextColor="#717182"
							/>
						</View>
					</View>

					{/* Deposit Button */}
					<Pressable style={styles.button} onPress={handleDeposit}>
						<LinearGradient
							style={styles.buttonGradient}
							locations={[0, 1]}
							colors={["#ffb900", "#fe9a00"]}
						>
							<Text style={styles.buttonText}>Deposit Money</Text>
						</LinearGradient>
					</Pressable>

					{/* Security Note */}
					<Text style={styles.securityNote}>
						(i) Your deposit is secure and will be added to your student balance.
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
	scrollContent: {
		flexGrow: 1,
		padding: 20,
		paddingBottom: 40,
		alignItems: "center",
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
		fontSize: 20,
		fontFamily: "Inter-Bold",
		fontWeight: "700",
		color: "#fff",
		letterSpacing: 0.5,
	},
	card: {
		width: "100%",
		borderRadius: 24,
		paddingHorizontal: 32,
		paddingTop: 30,
		paddingBottom: 36,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.08,
		shadowRadius: 20,
		elevation: 6,
	},
	logo: {
		width: 90,
		height: 60,
		marginBottom: 20,
	},
	inputSection: {
		width: "100%",
		marginBottom: 22,
	},
	sectionTitle: {
		fontSize: 16,
		fontFamily: "Arimo-Bold",
		fontWeight: "700",
		color: "#000",
		marginBottom: 4,
	},
	sectionSubtitle: {
		fontSize: 14,
		fontFamily: "Inter-Regular",
		color: "#6b7280",
		marginBottom: 10,
	},
	phoneInputWrapper: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#e5e5e5",
		borderRadius: 10,
		height: 55,
		paddingHorizontal: 16,
		elevation: 3,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 4,
	},
	phonePrefix: {
		fontSize: 16,
		fontFamily: "Inter-Bold",
		color: "#000",
		marginRight: 10,
	},
	phoneInput: {
		flex: 1,
		fontSize: 16,
		fontFamily: "Inter-Regular",
		color: "#000",
		height: 55,
	},
	amountInputWrapper: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#e5e5e5",
		borderRadius: 10,
		height: 55,
		paddingHorizontal: 16,
		elevation: 3,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 4,
	},
	amountPrefix: {
		fontSize: 16,
		fontFamily: "Inter-Bold",
		color: "#000",
		marginRight: 10,
	},
	amountInput: {
		flex: 1,
		fontSize: 16,
		fontFamily: "Inter-Regular",
		color: "#000",
		height: 55,
	},
	button: {
		width: "100%",
		height: 56,
		marginTop: 10,
		marginBottom: 18,
	},
	buttonGradient: {
		flex: 1,
		borderRadius: 14,
		justifyContent: "center",
		alignItems: "center",
		elevation: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.2,
		shadowRadius: 6,
	},
	buttonText: {
		fontSize: 14,
		fontFamily: "Arimo-Bold",
		fontWeight: "700",
		color: "#000",
		textAlign: "center",
	},
	securityNote: {
		fontSize: 13,
		fontFamily: "Inter-Regular",
		color: "#4a5565",
		textAlign: "center",
		marginTop: 6,
	},
});

export default MBWAY;
