namespace Shared.Services
{
    // سوق الإطلاق الأول - قيم تمهيدية للـ Seed فقط، والتشغيل يقرأ من قاعدة البيانات
    public static class MarketDefaults
    {
        public const string CountryIso = "AE";
        public const string CurrencyCode = "AED";
        public const string TimeZoneId = "Asia/Dubai";
        public const string DefaultLanguage = "ar";
        public const string PlatformCompanySlug = "veyra-mobility";

        // عطلة نهاية الأسبوع الرسمية في الإمارات (منذ 2022): السبت والأحد - أيام سعر نهاية الأسبوع
        public static readonly DayOfWeek[] WeekendDays = { DayOfWeek.Saturday, DayOfWeek.Sunday };
    }
}
