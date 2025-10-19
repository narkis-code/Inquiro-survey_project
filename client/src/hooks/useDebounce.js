import { useState, useEffect } from "react";

 /**
 * מחזיר גרסה "מרוסנת" של ערך, שמתעדכנת רק לאחר זמן מסוים של חוסר שינוי.
 *
 * @param {*} value הערך שרוצים לרסן
 * @param {number} delay ההשהיה במילישניות (ברירת מחדל: 500)
 * @returns {*} הערך המרוסן
 */
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup if value changes before delay ends
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
