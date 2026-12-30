namespace Shared.Services
{
    // Flags: كل نوع مركبة يحدد الوحدات المسموحة له (سكوتر بالساعة، حافلة باليوم...)
    public static class PricingUnits
    {
        public const int Hourly = 1;
        public const int Daily = 2;
        public const int Weekly = 4;
        public const int Monthly = 8;

        public const int Default = Daily | Weekly | Monthly;
        public const int All = Hourly | Daily | Weekly | Monthly;

        public static bool Supports(int flags, int unit) => (flags & unit) == unit;
    }
}
