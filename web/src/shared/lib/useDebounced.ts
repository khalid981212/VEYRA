import { useEffect, useState } from 'react';

// قيمة تتأخر حتى يتوقف التغيير (الكتابة) - لطلبات الخادم المبنية على حقول نصية
export function useDebounced<T>(value: T, ms = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), ms);
    return () => window.clearTimeout(timer);
  }, [value, ms]);
  return debounced;
}
