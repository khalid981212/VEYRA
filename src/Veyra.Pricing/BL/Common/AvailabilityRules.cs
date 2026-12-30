namespace BL.Common
{
    // الجزء المستقل عن قاعدة البيانات من شروط التوفر
    public static class AvailabilityRules
    {
        // تحقق الفترة نفسها (بلا قاعدة بيانات)
        public static string? ValidatePeriod(DateTime pickupAt, DateTime returnAt)
        {
            if (returnAt <= pickupAt) return "وقت الإرجاع يجب أن يكون بعد وقت الاستلام";
            if ((returnAt - pickupAt).TotalDays > RentalLimits.MaxDays) return $"أقصى مدة إيجار {RentalLimits.MaxDays} يوماً";
            return null;
        }
    }

    public static class RentalLimits
    {
        public const int MaxDays = 365;
        public const int MaxAdvanceDays = 365;            // أبعد تاريخ استلام يُقبل
    }
}
