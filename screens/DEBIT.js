import * as React from "react";
import { StyleSheet, Pressable, View, Text, Dimensions, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NavigationContext } from "../NavigationContext";
import CreditCard from "../components/CreditCard";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("screen");

const DEBIT = () => {
	const { goBack } = React.useContext(NavigationContext);
	const insets = useSafeAreaInsets();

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
					<Text style={styles.headerTitle}>Debit / Credit</Text>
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
					<CreditCard />

					<View style={styles.securityNoteWrapper}>
						<Text style={styles.securityNote}>
							(i) Your deposit is secure and will be added to your student balance.
						</Text>
					</View>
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
		flex: 1,
		fontSize: 20,
		fontFamily: "Inter-Bold",
		fontWeight: "700",
		color: "#fff",
	},
	card: {
		width: "100%",
		borderRadius: 24,
		paddingHorizontal: 24,
		paddingTop: 30,
		paddingBottom: 40,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.08,
		shadowRadius: 20,
		elevation: 6,
	},
	securityNoteWrapper: {
		marginTop: 30,
		paddingHorizontal: 20,
	},
	securityNote: {
		fontSize: 14,
		fontFamily: "Inter-Regular",
		color: "#4a5565",
		textAlign: "center",
	},
});

export default DEBIT;
