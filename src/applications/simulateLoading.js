// src/applications/simulateLoading.js
import { useState, useEffect } from "react";

/**
 * A utility hook to simulate an initial page load or delay
 * for a better user experience on first render.
 *
 * @param {number} delay - The time in milliseconds for the delay (default: 1000ms).
 * @returns {boolean} - Returns true during the delay, false afterward.
 */
export default function useSimulateLoading(delay = 1000) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Only simulate loading on mount
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delay);

    // Cleanup the timer if the component unmounts
    return () => clearTimeout(timer);
  }, [delay]);

  return isLoading;
}
