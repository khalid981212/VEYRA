import { ar } from './ar';
import { en } from './en';
import { tr } from './tr';
import type { Lang } from './config';

// متاح للخادم (البيانات الوصفية) والعميل
export const dictionaries = { ar, en, tr };
export const getDictionary = (lang: Lang) => dictionaries[lang];
