/**
 * SwipePager Navigation - Usage Examples
 * 
 * This file demonstrates how to use the swipe navigation system
 * in your screen components.
 */

import { usePagerNavigation } from "../contexts/PagerContext";

/**
 * EXAMPLE 1: Basic Navigation in a Screen
 * ========================================
 * 
 * import { usePagerNavigation } from "../contexts/PagerContext";
 * 
 * const MyScreen = () => {
 *   const { goToNext, goToPrevious, currentPage, isLastPage } = usePagerNavigation();
 * 
 *   return (
 *     <View>
 *       <Button title="Previous" onPress={goToPrevious} />
 *       <Text>Page {currentPage + 1}</Text>
 *       <Button title="Next" onPress={goToNext} disabled={isLastPage} />
 *     </View>
 *   );
 * };
 */

/**
 * EXAMPLE 2: Navigate to Specific Screen by Name
 * ===============================================
 * 
 * const LoginScreen = () => {
 *   const { goToScreen } = usePagerNavigation();
 * 
 *   const handleLoginSuccess = () => {
 *     goToScreen("DashBoard"); // Navigate to DashBoard screen
 *   };
 * 
 *   return (
 *     <Pressable onPress={handleLoginSuccess}>
 *       <Text>Login</Text>
 *     </Pressable>
 *   );
 * };
 */

/**
 * EXAMPLE 3: Navigate to Specific Page Index
 * ==========================================
 * 
 * const OnboardingScreen = () => {
 *   const { setPage, totalPages } = usePagerNavigation();
 * 
 *   const skipToEnd = () => {
 *     setPage(totalPages - 1); // Go to last page
 *   };
 * 
 *   return (
 *     <Pressable onPress={skipToEnd}>
 *       <Text>Skip</Text>
 *     </Pressable>
 *   );
 * };
 */

/**
 * EXAMPLE 4: Conditional Rendering Based on Current Page
 * =======================================================
 * 
 * const NavigationBar = () => {
 *   const { currentPage, isFirstPage, isLastPage } = usePagerNavigation();
 * 
 *   return (
 *     <View style={styles.navbar}>
 *       {!isFirstPage && <BackButton />}
 *       <PageIndicator current={currentPage} />
 *       {!isLastPage && <NextButton />}
 *     </View>
 *   );
 * };
 */

/**
 * EXAMPLE 5: Available Navigation Methods
 * =======================================
 * 
 * const { 
 *   // Navigation methods
 *   goToNext,           // Go to next page (with animation)
 *   goToPrevious,       // Go to previous page (with animation)
 *   setPage,            // Go to specific page index (with animation)
 *   setPageWithoutAnimation, // Go to specific page (instant)
 *   goToScreen,         // Go to screen by name (e.g., "DashBoard")
 *   
 *   // State
 *   currentPage,        // Current page index (0-based)
 *   totalPages,         // Total number of pages
 *   isFirstPage,        // Boolean: is current page the first?
 *   isLastPage,         // Boolean: is current page the last?
 *   
 *   // Screen mapping
 *   screenMap,          // Object: { screenName: pageIndex }
 * } = usePagerNavigation();
 */

/**
 * SCREEN ORDER (defined in App.js):
 * =================================
 * 0: Login (Root.js)
 * 1: Welcome
 * 2: JoinUS
 * 3: CreateAccount
 * 4: TermsConditions (Root1.js)
 * 5: IdentityConfirmation
 * 6: Identity2Confirmation
 * 7: DashBoard
 * 8: Notification
 * 9: LOGOUT
 */

export default {};
