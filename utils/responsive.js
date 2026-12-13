import { Dimensions } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Base design width (from Figma export)
const BASE_WIDTH = 440;
const BASE_HEIGHT = 956;

/**
 * Responsive width helper - converts percentage to actual width
 * @param {number} percentage - Width as percentage of screen (0-100)
 * @returns {number} Actual width in pixels
 */
export const wp = (percentage) => {
  return (percentage / 100) * SCREEN_WIDTH;
};

/**
 * Responsive height helper - converts percentage to actual height
 * @param {number} percentage - Height as percentage of screen (0-100)
 * @returns {number} Actual height in pixels
 */
export const hp = (percentage) => {
  return (percentage / 100) * SCREEN_HEIGHT;
};

/**
 * Scale based on screen width
 * @param {number} size - Size from base design
 * @returns {number} Scaled size for current screen
 */
export const scale = (size) => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Scale with moderate factor - useful for fonts to prevent extreme scaling
 * @param {number} size - Base size to scale
 * @param {number} factor - Scaling factor (0-1), where 0 = no scaling, 1 = full scaling
 * @returns {number} Moderately scaled size
 */
export const moderateScale = (size, factor = 0.5) => {
  return size + (scale(size) - size) * factor;
};

/**
 * Get current screen dimensions
 * @returns {Object} Object with width and height
 */
export const getDimensions = () => ({
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
});

/**
 * Check if device has a small screen
 * @returns {boolean} True if screen width is less than 375px
 */
export const isSmallDevice = () => SCREEN_WIDTH < 375;

/**
 * Check if device has a large screen (tablet)
 * @returns {boolean} True if screen width is 768px or larger
 */
export const isLargeDevice = () => SCREEN_WIDTH >= 768;
