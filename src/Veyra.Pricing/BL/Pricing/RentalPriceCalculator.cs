using BL.Dtos;
using Domains;
using Shared.Services;

namespace BL.Pricing
{
    // قواعد التسعير لمركبة واحدة - تُبنى من TbVehiclePricing + المواسم + نوع المركبة
    public sealed class PricingRules
    {
        public int SupportedUnits { get; init; }
        public string CurrencyCode { get; init; } = null!;
        public int CurrencyDecimals { get; init; } = 2;

        public decimal? HourlyRate { get; init; }
        public decimal? DailyRate { get; init; }
        public decimal? WeeklyRate { get; init; }
        public decimal? MonthlyRate { get; init; }

        public int MinRentalHours { get; init; } = 1;
        public int MinRentalDays { get; init; } = 1;
        public int? MaxRentalDays { get; init; }

        public decimal SecurityDeposit { get; init; }
        public decimal? ExtraKmFee { get; init; }
        public int? DailyMileageLimitKm { get; init; }

        public IReadOnlyList<SeasonRule> Seasons { get; init; } = Array.Empty<SeasonRule>();

        // نهاية الأسبوع: نسبة على سعر اليوم (الشريحة اليومية فقط) فوق تعديل الموسم
        public decimal? WeekendPercent { get; init; }
        public IReadOnlyCollection<DayOfWeek> WeekendDays { get; init; } = MarketDefaults.WeekendDays;
    }

    public sealed record SeasonRule(string Name, DateOnly Start, DateOnly End, decimal Percent);

    // ═══════════════════════════════════════════════════════════
    // حساب سعر الإيجار - دالة نقية بلا قاعدة بيانات (تُختبر بسهولة وتُستخدم في
    // معاينة الشركة، صفحة المركبة للعميل، وإنشاء الحجز لاحقاً بنفس النتيجة)
    //
    //   • أقل من 24 ساعة ونوع المركبة يدعم الساعة → بالساعة، وبحد أقصى سعر يوم واحد
    //   • غير ذلك بالأيام: كل 24 ساعة يوم، والزيادة فوق 59 دقيقة تُحسب يوماً
    //   • الشريحة حسب المدة: 30+ يوماً سعر الشهر/30، 7+ أيام سعر الأسبوع/7، وإلا سعر اليوم
    //   • كل يوم يقع في موسم يُعدَّل سعره بنسبة الموسم
    //   • بالسعر اليومي: أيام نهاية الأسبوع تُعدَّل بنسبة نهاية الأسبوع (بعد الموسم)
    //   • الأوقات بتوقيت الفرع المحلي (التاريخ يحدد الموسم)
    // ═══════════════════════════════════════════════════════════
    public static class RentalPriceCalculator
    {
        public const int GraceMinutes = 59;
        public const int MaxRentalDaysHardLimit = 365;

        public static OperationResult<RentalQuoteDto> Calculate(PricingRules rules, DateTime pickupAt, DateTime returnAt)
        {
            var minutes = (returnAt - pickupAt).TotalMinutes;
            if (minutes <= 0)
                return OperationResult<RentalQuoteDto>.Failure("وقت الإرجاع يجب أن يكون بعد وقت الاستلام");

            if (minutes > MaxRentalDaysHardLimit * 1440d)
                return OperationResult<RentalQuoteDto>.Failure($"أقصى مدة إيجار {MaxRentalDaysHardLimit} يوماً");

            var hourlyAvailable = PricingUnits.Supports(rules.SupportedUnits, PricingUnits.Hourly) && rules.HourlyRate is > 0;
            var dailyAvailable = rules.DailyRate is > 0 || rules.WeeklyRate is > 0 || rules.MonthlyRate is > 0;

            if (!hourlyAvailable && !dailyAvailable)
                return OperationResult<RentalQuoteDto>.Failure("لم تُحدد أسعار هذه المركبة بعد");

            var quote = new RentalQuoteDto
            {
                CurrencyCode = rules.CurrencyCode,
                PickupAt = pickupAt,
                ReturnAt = returnAt,
                SecurityDeposit = rules.SecurityDeposit,
                ExtraKmFee = rules.ExtraKmFee
            };

            var result = hourlyAvailable && (minutes < 1440 || !dailyAvailable)
                ? CalculateHourly(rules, quote, pickupAt, minutes)
                : CalculateDaily(rules, quote, pickupAt, minutes);

            if (!result.IsSuccess) return result;

            quote.Subtotal = quote.Lines.Sum(l => l.Total);
            return OperationResult<RentalQuoteDto>.Success(quote, "تم حساب السعر");
        }

        private static OperationResult<RentalQuoteDto> CalculateHourly(PricingRules rules, RentalQuoteDto quote, DateTime pickupAt, double minutes)
        {
            var hours = Math.Max((int)Math.Ceiling(minutes / 60d), rules.MinRentalHours);
            var season = SeasonFor(rules, DateOnly.FromDateTime(pickupAt));
            var hourPrice = Round(rules, Adjust(rules.HourlyRate!.Value, season));
            var total = hourPrice * hours;

            quote.BillableHours = hours;
            quote.IncludedKm = rules.DailyMileageLimitKm;

            // الساعات لا تتجاوز سعر يوم كامل - العميل يحصل دائماً على الأوفر
            if (rules.DailyRate is > 0 && minutes <= 1440)
            {
                var dayPrice = Round(rules, Adjust(rules.DailyRate.Value, season));
                if (dayPrice < total)
                {
                    quote.PricingUnit = PricingUnits.Daily;
                    quote.BillableDays = 1;
                    quote.Lines.Add(Line(season?.Name ?? "يوم واحد (أوفر من الساعات)", 1, "يوم", dayPrice));
                    return OperationResult<RentalQuoteDto>.Success(quote);
                }
            }

            quote.PricingUnit = PricingUnits.Hourly;
            quote.Lines.Add(Line(season != null ? $"ساعات - {season.Name}" : "ساعات", hours, "ساعة", hourPrice));
            return OperationResult<RentalQuoteDto>.Success(quote);
        }

        // عدد الأيام المحتسبة لفترة - نفس القاعدة في البحث (فلتر أقل/أقصى مدة) والحساب
        public static int BillableDays(DateTime pickupAt, DateTime returnAt)
        {
            var minutes = (returnAt - pickupAt).TotalMinutes;
            var days = (int)(minutes / 1440d);
            if (minutes - days * 1440d > GraceMinutes) days++;
            return Math.Max(days, 1);
        }

        private static OperationResult<RentalQuoteDto> CalculateDaily(PricingRules rules, RentalQuoteDto quote, DateTime pickupAt, double minutes)
        {
            var days = BillableDays(pickupAt, pickupAt.AddMinutes(minutes));

            if (days < rules.MinRentalDays)
                return OperationResult<RentalQuoteDto>.Failure($"أقل مدة لهذه المركبة {rules.MinRentalDays} {DayWord(rules.MinRentalDays)}");

            if (rules.MaxRentalDays is { } max && days > max)
                return OperationResult<RentalQuoteDto>.Failure($"أقصى مدة لهذه المركبة {max} {DayWord(max)}");

            // الشريحة: الأطول مدة أولاً
            decimal perDay;
            string tierLabel;
            if (days >= 30 && rules.MonthlyRate is > 0)
            {
                perDay = rules.MonthlyRate.Value / 30m; tierLabel = "سعر شهري"; quote.PricingUnit = PricingUnits.Monthly;
            }
            else if (days >= 7 && rules.WeeklyRate is > 0)
            {
                perDay = rules.WeeklyRate.Value / 7m; tierLabel = "سعر أسبوعي"; quote.PricingUnit = PricingUnits.Weekly;
            }
            else if (rules.DailyRate is > 0)
            {
                perDay = rules.DailyRate.Value; tierLabel = "سعر يومي"; quote.PricingUnit = PricingUnits.Daily;
            }
            else
            {
                var minDays = rules.WeeklyRate is > 0 ? 7 : 30;
                return OperationResult<RentalQuoteDto>.Failure($"هذه المركبة تؤجَّر لـ {minDays} يوماً على الأقل");
            }

            // تجميع الأيام المتتالية بنفس السعر في سطر واحد
            var start = DateOnly.FromDateTime(pickupAt);
            var groups = new List<(string Label, decimal Price, int Count)>();
            for (var i = 0; i < days; i++)
            {
                var date = start.AddDays(i);
                var season = SeasonFor(rules, date);
                var label = season != null ? $"{tierLabel} - {season.Name}" : tierLabel;
                var price = Adjust(perDay, season);   // بلا تقريب - التقريب على إجمالي السطر (7 أيام × 1200/7 = 1200 بالضبط)

                if (quote.PricingUnit == PricingUnits.Daily && rules.WeekendPercent is { } weekend && weekend != 0 && rules.WeekendDays.Contains(date.DayOfWeek))
                {
                    price *= 1 + weekend / 100m;
                    label += " - نهاية الأسبوع";
                }

                var idx = groups.FindIndex(g => g.Label == label && g.Price == price);
                if (idx >= 0) groups[idx] = (label, price, groups[idx].Count + 1);
                else groups.Add((label, price, 1));
            }

            foreach (var g in groups)
                quote.Lines.Add(new RentalQuoteLineDto
                {
                    Label = g.Label,
                    Quantity = g.Count,
                    UnitLabel = "يوم",
                    UnitPrice = Round(rules, g.Price),
                    Total = Round(rules, g.Price * g.Count)
                });

            quote.BillableDays = days;
            quote.IncludedKm = rules.DailyMileageLimitKm * days;
            return OperationResult<RentalQuoteDto>.Success(quote);
        }

        private static SeasonRule? SeasonFor(PricingRules rules, DateOnly date)
            => rules.Seasons.FirstOrDefault(s => s.Start <= date && date <= s.End);

        private static decimal Adjust(decimal price, SeasonRule? season)
            => season == null ? price : price * (1 + season.Percent / 100m);

        private static decimal Round(PricingRules rules, decimal value)
            => Math.Round(value, rules.CurrencyDecimals, MidpointRounding.AwayFromZero);

        private static RentalQuoteLineDto Line(string label, int qty, string unit, decimal price) => new()
        {
            Label = label,
            Quantity = qty,
            UnitLabel = unit,
            UnitPrice = price,
            Total = price * qty
        };

        private static string DayWord(int n) => n is >= 3 and <= 10 ? "أيام" : "يوماً";
    }
}
