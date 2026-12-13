import * as React from "react";
import { StyleSheet, View, Text, Pressable, Dimensions, ScrollView } from "react-native";
import { Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NavigationContext } from "../NavigationContext";
import Icon2 from "../assets/Icon.svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("screen");

const Deposit = () => {
	const { navigate, goBack } = React.useContext(NavigationContext);
	const insets = useSafeAreaInsets();

	return (
		<View style={styles.container}>
			{/* Header with back button, IPB logo, and avatar */}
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
					<Text style={styles.headerTitle}>Deposit</Text>
				</View>
			</LinearGradient>

			<ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
				{/* Main content card */}
				<LinearGradient
					style={styles.card}
					locations={[0, 1]}
					colors={["#ffffff", "#f9fafb"]}
				>
					{/* Title */}
					<Text style={styles.title}>Activate Your Account</Text>

					{/* Initial Deposit Info Box */}
					<View style={styles.infoBox}>
						<Icon2 style={styles.infoIcon} width={25} height={25} />
						<View style={styles.infoTextWrapper}>
							<Text style={styles.infoTitle}>Initial Deposit Required</Text>
							<Text style={styles.infoDescription}>
								To activate your IPB Bank account, you need to make a minimum deposit of €5.00. This amount will be available in your account immediately.
							</Text>
						</View>
					</View>

					{/* Deposit Methods */}
					<Text style={styles.sectionTitle}>Deposit Methods</Text>
					<Text style={styles.sectionSubtitle}>Choose one of the Methods</Text>

					{/* MB WAY */}
					<Pressable onPress={() => navigate("MBWAY")}>
						<LinearGradient
							colors={["#ffb900", "#fe9a00"]}
							style={styles.methodCard}
						>
							<Image
								source={require("../assets/image-281.png")}
								style={styles.methodIcon}
							/>
							<Text style={styles.methodLabel}>MB WAY</Text>
						</LinearGradient>
					</Pressable>

					{/* Debit/Credit */}
					<Pressable onPress={() => navigate("Debit")}>
						<LinearGradient
							colors={["#ffb900", "#fe9a00"]}
							style={styles.methodCard}
						>
							<Image
								source={require("../assets/image-361.png")}
								style={styles.methodIcon}
							/>
							<Text style={styles.methodLabel}>Debit/Credit</Text>
						</LinearGradient>
					</Pressable>

					{/* Apple Pay */}
					<Pressable onPress={() => navigate("APPLEPAY")}>
						<LinearGradient
							colors={["#ffb900", "#fe9a00"]}
							style={styles.methodCard}
						>
							<Image
								source={require("../assets/image-371.png")}
								style={styles.methodIcon}
							/>
							<Text style={styles.methodLabel}>Apple Pay</Text>
						</LinearGradient>
					</Pressable>

					{/* Footnotes */}
					<Text style={styles.footnote}>Funds appear instantly after confirmation</Text>
					<Text style={styles.securityNote}>
						(ⓘ) Your deposit is secure and will be added to your student balance.
					</Text>
				</LinearGradient>
			</ScrollView>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		width: SCREEN_WIDTH,
		height: SCREEN_HEIGHT,
		backgroundColor: "#f3f4f6",
	},
	scrollContent: {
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
		width: 30,
		height: 30,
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
		paddingHorizontal: 30,
		paddingTop: 25,
		paddingBottom: 30,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.08,
		shadowRadius: 20,
		elevation: 6,
	},
	title: {
		fontSize: 22,
		fontFamily: "Inter-Bold",
		fontWeight: "700",
		color: "#a8367a",
		textAlign: "center",
		marginBottom: 15,
		letterSpacing: 0.5,
	},
	infoBox: {
		width: "100%",
		flexDirection: "row",
		backgroundColor: "rgba(255, 255, 255, 0.95)",
		borderRadius: 16,
		padding: 15,
		marginBottom: 20,
		elevation: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.25,
		shadowRadius: 4,
	},
	infoIcon: {
		width: 25,
		height: 25,
		marginRight: 12,
		marginTop: 2,
	},
	infoTextWrapper: {
		flex: 1,
	},
	infoTitle: {
		fontSize: 16,
		fontFamily: "Arimo-Regular",
		color: "#111828",
		marginBottom: 5,
	},
	infoDescription: {
		fontSize: 13,
		fontFamily: "Arimo-Regular",
		color: "#454c55",
		lineHeight: 18,
	},
	sectionTitle: {
		fontSize: 18,
		fontFamily: "Inter-ExtraBold",
		fontWeight: "800",
		color: "#000",
		letterSpacing: 0.5,
		marginBottom: 5,
	},
	sectionSubtitle: {
		fontSize: 14,
		fontFamily: "Inter-ExtraBold",
		fontWeight: "800",
		color: "#8b117a",
		letterSpacing: 0.5,
		marginBottom: 15,
	},
	methodCard: {
		width: 240,
		height: 52,
		borderRadius: 14,
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 15,
		marginBottom: 12,
		elevation: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.25,
		shadowRadius: 4,
	},
	methodIcon: {
		width: 40,
		height: 40,
		marginRight: 12,
	},
	methodLabel: {
		fontSize: 16,
		fontFamily: "Arimo-Regular",
		color: "#000",
	},
	footnote: {
		fontSize: 13,
		fontFamily: "Arimo-Bold",
		fontWeight: "700",
		color: "#fff",
		marginTop: 10,
		marginBottom: 10,
	},
	securityNote: {
		fontSize: 14,
		fontFamily: "Inter-Regular",
		color: "#364153",
		textAlign: "center",
		paddingHorizontal: 10,
	},
});

export default Deposit;
