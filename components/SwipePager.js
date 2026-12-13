import * as React from "react";
import { useRef, useCallback, useMemo } from "react";
import { StyleSheet, View, Dimensions } from "react-native";
import PagerView from "react-native-pager-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

/**
 * SwipePager - A reusable horizontal pager container
 * 
 * Features:
 * - Native gesture-based swiping (left/right)
 * - Smooth animations on iOS and Android
 * - Screens don't re-mount when swiping
 * - Programmatic navigation via ref
 * - Page change callbacks
 * 
 * @param {Object} props
 * @param {React.ReactNode[]} props.children - Screen components to render
 * @param {number} props.initialPage - Starting page index (default: 0)
 * @param {function} props.onPageSelected - Callback when page changes
 * @param {function} props.onPageScroll - Callback during scroll (for animations)
 * @param {boolean} props.scrollEnabled - Enable/disable swiping (default: true)
 * @param {string} props.orientation - 'horizontal' | 'vertical' (default: 'horizontal')
 * @param {Object} props.style - Additional container styles
 */
const SwipePager = React.forwardRef(
  (
    {
      children,
      initialPage = 0,
      onPageSelected,
      onPageScroll,
      scrollEnabled = true,
      orientation = "horizontal",
      style,
      showPageIndicator = false,
    },
    ref
  ) => {
    const pagerRef = useRef(null);
    const [currentPage, setCurrentPage] = React.useState(initialPage);
    const insets = useSafeAreaInsets();

    // Expose navigation methods via ref
    React.useImperativeHandle(ref, () => ({
      // Navigate to specific page
      setPage: (pageIndex) => {
        pagerRef.current?.setPage(pageIndex);
      },
      // Navigate to specific page without animation
      setPageWithoutAnimation: (pageIndex) => {
        pagerRef.current?.setPageWithoutAnimation(pageIndex);
      },
      // Get current page index
      getCurrentPage: () => currentPage,
      // Navigate to next page
      goToNext: () => {
        const nextPage = Math.min(currentPage + 1, React.Children.count(children) - 1);
        pagerRef.current?.setPage(nextPage);
      },
      // Navigate to previous page
      goToPrevious: () => {
        const prevPage = Math.max(currentPage - 1, 0);
        pagerRef.current?.setPage(prevPage);
      },
    }));

    // Handle page selection
    const handlePageSelected = useCallback(
      (event) => {
        const { position } = event.nativeEvent;
        setCurrentPage(position);
        onPageSelected?.(position);
      },
      [onPageSelected]
    );

    // Handle page scroll (for custom animations/indicators)
    const handlePageScroll = useCallback(
      (event) => {
        onPageScroll?.(event.nativeEvent);
      },
      [onPageScroll]
    );

    // Memoize children to prevent unnecessary re-renders
    const pages = useMemo(() => {
      return React.Children.map(children, (child, index) => (
        <View key={index} style={styles.page}>
          {child}
        </View>
      ));
    }, [children]);

    const pageCount = React.Children.count(children);

    return (
      <View style={[styles.container, style]}>
        <PagerView
          ref={pagerRef}
          style={styles.pagerView}
          initialPage={initialPage}
          onPageSelected={handlePageSelected}
          onPageScroll={handlePageScroll}
          scrollEnabled={scrollEnabled}
          orientation={orientation}
          // Performance optimizations
          offscreenPageLimit={1} // Keep 1 page on each side in memory
          overdrag={false} // Prevent over-scrolling at edges
        >
          {pages}
        </PagerView>

        {/* Optional Page Indicator */}
        {showPageIndicator && (
          <View style={[styles.indicatorContainer, { bottom: insets.bottom + 20 }]}>
            {Array.from({ length: pageCount }).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  currentPage === index && styles.indicatorActive,
                ]}
              />
            ))}
          </View>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pagerView: {
    flex: 1,
  },
  page: {
    flex: 1,
    width: SCREEN_WIDTH,
  },
  indicatorContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(128, 0, 128, 0.3)",
  },
  indicatorActive: {
    width: 24,
    backgroundColor: "#800080",
  },
});

export default SwipePager;
