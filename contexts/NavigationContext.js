import * as React from "react";
import { createContext, useContext, useCallback } from "react";
import { usePagerNavigation } from "./PagerContext";

/**
 * NavigationContext - Provides simplified navigation interface
 * 
 * This wraps the PagerContext to provide navigate() and goBack() methods
 * that are easier to use in individual screens.
 */
const NavigationContext = createContext(null);

/**
 * Hook to access navigation from any screen
 * 
 * Usage in a screen component:
 * const { navigate, goBack } = useContext(NavigationContext);
 */
export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};

/**
 * NavigationProvider - Wraps screens to provide navigation context
 * Must be used inside PagerProvider
 */
export const NavigationProvider = ({ children }) => {
  const { goToScreen, goToPrevious, currentPage, screenMap } = usePagerNavigation();

  const navigate = useCallback((screenName) => {
    goToScreen(screenName);
  }, [goToScreen]);

  const goBack = useCallback(() => {
    goToPrevious();
  }, [goToPrevious]);

  const value = {
    navigate,
    goBack,
    currentPage,
    screenMap,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

export { NavigationContext };
export default NavigationContext;
