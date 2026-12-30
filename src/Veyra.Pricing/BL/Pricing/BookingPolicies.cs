namespace BL.Pricing
{
    // ═══════════════════════════════════════════════════════════
    // سياسات قابلة للاختبار بلا قاعدة بيانات: الإلغاء والتأخير
    // ═══════════════════════════════════════════════════════════
    public static class BookingPolicies
    {
        // نسبة الاسترداد عند إلغاء العميل الآن: مجاني قبل المهلة، وبعدها نسبة الشركة حتى موعد الاستلام
        public static int CustomerRefundPercent(DateTime pickupAt, DateTime branchNow, int freeHours, int lateRefundPercent)
        {
            if (branchNow >= pickupAt) return 0;
            return (pickupAt - branchNow).TotalHours >= freeHours ? 100 : Math.Clamp(lateRefundPercent, 0, 100);
        }

        // ═══ رسوم التأخير ═══
        // بعد مهلة السماح: كل ساعة (أو جزء منها) بسعر الساعة، وإن لم يوجد فسعر اليوم ÷ 4
        // وبحد أقصى سعر يوم كامل لكل 24 ساعة تأخير - العميل لا يدفع أكثر من تمديد الإيجار
        public static (decimal Fee, int LateHours) LateFee(DateTime returnAt, DateTime actualReturnAt, int graceMinutes,
            decimal? hourlyRate, decimal? dailyRate, decimal? weeklyRate, int decimals = 2)
        {
            var lateMinutes = (actualReturnAt - returnAt).TotalMinutes;
            if (lateMinutes <= graceMinutes) return (0, 0);

            var day = dailyRate ?? (weeklyRate is { } w ? w / 7m : 0);
            var hour = hourlyRate ?? (day > 0 ? day / 4m : 0);
            if (hour <= 0) return (0, 0);

            var hours = (int)Math.Ceiling(lateMinutes / 60d);
            var fullDays = hours / 24;
            var remaining = hours % 24;

            var fee = fullDays * (day > 0 ? day : hour * 24) + Math.Min(remaining * hour, day > 0 ? day : decimal.MaxValue);
            return (Math.Round(fee, decimals, MidpointRounding.AwayFromZero), hours);
        }
    }
}
