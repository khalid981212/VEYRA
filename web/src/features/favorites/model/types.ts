import type { VehicleCard } from '@/features/catalog/model/types';

// عنصر المفضلة = بطاقة المركبة كما في البحث + تنبيه السعر
export interface Favorite {
  vehicle: VehicleCard;
  priceAlert: boolean;
  addedAt: string;
}
