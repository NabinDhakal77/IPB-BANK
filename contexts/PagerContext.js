import React from "react";
import { BackHandler, Keyboard } from "react-native";

const PagerContext = React.createContext(null);
export const usePagerNavigation = () => React.useContext(PagerContext);

export function PagerProvider({ screens, children }) {
  const [history, setHistory] = React.useState(["Welcome"]);
  const screenMap = React.useMemo(() =>
    Object.fromEntries(screens.map(({name}, index) => [name, index])), [screens]);
  const currentPage = screenMap[history[history.length - 1]];
  const goToScreen = React.useCallback(name => {
    if (!Object.hasOwn(screenMap, name)) return;
    Keyboard.dismiss();
    setHistory(stack => {
      if (name === "Welcome") return ["Welcome"];
      const index = stack.indexOf(name);
      if (index >= 0) return stack.slice(0, index + 1);
      if (name === "DashBoard") return [name];
      return [...stack, name];
    });
  }, [screenMap]);
  const goToPrevious = React.useCallback(() => {
    Keyboard.dismiss();
    setHistory(stack => stack.length > 1 ? stack.slice(0, -1) : stack);
  }, []);
  React.useEffect(() => {
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      if (history.length === 1) return false;
      goToPrevious();
      return true;
    });
    return () => listener.remove();
  }, [history, goToPrevious]);
  const goToNext = () => goToScreen(screens[currentPage + 1]?.name);
  return <PagerContext.Provider value={{history, currentPage, screenMap, goToScreen, goToPrevious, goToNext}}>
    {children}
  </PagerContext.Provider>;
}
