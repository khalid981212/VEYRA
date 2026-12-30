using Shared.Services;

namespace BL.Pricing
{
    public sealed record ResolvedDelivery(int Kind, string Address, decimal Latitude, decimal Longitude, decimal DistanceKm, decimal Fee);

    // مسافة تقديرية ورسوم التوصيل - مطابق لـ deliveryEstimate في الموقع والتطبيق (للعرض فقط؛ الخادم يحسب)
    public static class DeliveryPricing
    {
        public static decimal DistanceKm(decimal lat1, decimal lng1, decimal lat2, decimal lng2)
        {
            const double R = 6371.0;
            double Rad(decimal d) => (double)d * Math.PI / 180.0;
            var dLat = Rad(lat2 - lat1);
            var dLng = Rad(lng2 - lng1);
            var a = Math.Sin(dLat / 2) * Math.Sin(dLat / 2) + Math.Cos(Rad(lat1)) * Math.Cos(Rad(lat2)) * Math.Sin(dLng / 2) * Math.Sin(dLng / 2);
            var straight = 2 * R * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
            return Math.Round((decimal)straight * DeliveryRules.RoadFactor, 1, MidpointRounding.AwayFromZero);
        }

        public static decimal Fee(decimal baseFee, decimal? perKm, decimal distanceKm, int decimals)
            => Math.Round(baseFee + (perKm ?? 0) * Math.Ceiling(distanceKm), decimals, MidpointRounding.AwayFromZero);

        public static bool ValidCoordinates(decimal lat, decimal lng) => lat is >= -90 and <= 90 && lng is >= -180 and <= 180 && (lat != 0 || lng != 0);
    }
}
