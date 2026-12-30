using BL.Pricing;
using Shared.Services;

namespace Veyra.Tests.Rules
{
    // حساب سعر الإيجار: الأيام ومهلة الـ 59 دقيقة، الشرائح، المواسم، والساعات
    public class RentalPriceCalculatorTests
    {
        private static readonly DateTime Pickup = new(2026, 12, 1, 10, 0, 0);

        private static PricingRules Rules(int units = PricingUnits.Default, decimal? hourly = null, decimal? daily = 200m,
            decimal? weekly = 1200m, decimal? monthly = 4500m, int minDays = 1, int? maxDays = null, params SeasonRule[] seasons) => new()
        {
            SupportedUnits = units,
            CurrencyCode = "AED",
            CurrencyDecimals = 2,
            HourlyRate = hourly,
            DailyRate = daily,
            WeeklyRate = weekly,
            MonthlyRate = monthly,
            MinRentalDays = minDays,
            MaxRentalDays = maxDays,
            SecurityDeposit = 1000m,
            DailyMileageLimitKm = 250,
            Seasons = seasons
        };

        [Fact]
        public void OneFullDay_IsOneDailyRate()
        {
            var r = RentalPriceCalculator.Calculate(Rules(), Pickup, Pickup.AddDays(1));

            Assert.True(r.IsSuccess);
            Assert.Equal(1, r.Data.BillableDays);
            Assert.Equal(200m, r.Data.Subtotal);
            Assert.Equal(PricingUnits.Daily, r.Data.PricingUnit);
            Assert.Equal(250, r.Data.IncludedKm);
            Assert.Equal(1000m, r.Data.SecurityDeposit);
        }

        [Theory]
        [InlineData(0, 1)]
        [InlineData(59, 1)]      // مهلة السماح
        [InlineData(60, 2)]      // ساعة كاملة فوق اليوم = يوم إضافي
        [InlineData(1439, 2)]
        [InlineData(1440, 2)]
        public void ExtraMinutes_OverGrace_AddADay(int extraMinutes, int expectedDays)
            => Assert.Equal(expectedDays, RentalPriceCalculator.BillableDays(Pickup, Pickup.AddDays(1).AddMinutes(extraMinutes)));

        [Fact]
        public void ShortPeriod_StillBillsOneDay()
            => Assert.Equal(1, RentalPriceCalculator.BillableDays(Pickup, Pickup.AddHours(3)));

        [Fact]
        public void SevenDays_UsesWeeklyTier_WithoutRoundingDrift()
        {
            var r = RentalPriceCalculator.Calculate(Rules(), Pickup, Pickup.AddDays(7));

            Assert.True(r.IsSuccess);
            Assert.Equal(PricingUnits.Weekly, r.Data.PricingUnit);
            Assert.Equal(1200m, r.Data.Subtotal);
            Assert.Equal(7 * 250, r.Data.IncludedKm);
        }

        [Fact]
        public void ThirtyDays_UsesMonthlyTier()
        {
            var r = RentalPriceCalculator.Calculate(Rules(), Pickup, Pickup.AddDays(30));

            Assert.True(r.IsSuccess);
            Assert.Equal(PricingUnits.Monthly, r.Data.PricingUnit);
            Assert.Equal(4500m, r.Data.Subtotal);
        }

        [Fact]
        public void Season_AdjustsOnlyTheDaysInside_AndSplitsLines()
        {
            var season = new SeasonRule("الأعياد", new DateOnly(2026, 12, 2), new DateOnly(2026, 12, 31), 10m);
            var r = RentalPriceCalculator.Calculate(Rules(seasons: season), Pickup, Pickup.AddDays(2));

            Assert.True(r.IsSuccess);
            Assert.Equal(200m + 220m, r.Data.Subtotal);
            Assert.Equal(2, r.Data.Lines.Count);
        }

        [Fact]
        public void Hours_BilledHourly_WhenCheaperThanADay()
        {
            var r = RentalPriceCalculator.Calculate(Rules(PricingUnits.All, hourly: 30m), Pickup, Pickup.AddHours(3));

            Assert.True(r.IsSuccess);
            Assert.Equal(PricingUnits.Hourly, r.Data.PricingUnit);
            Assert.Equal(3, r.Data.BillableHours);
            Assert.Equal(90m, r.Data.Subtotal);
        }

        [Fact]
        public void Hours_CappedAtOneDay()
        {
            var r = RentalPriceCalculator.Calculate(Rules(PricingUnits.All, hourly: 30m), Pickup, Pickup.AddHours(8));

            Assert.True(r.IsSuccess);
            Assert.Equal(PricingUnits.Daily, r.Data.PricingUnit);
            Assert.Equal(200m, r.Data.Subtotal);
        }

        [Fact]
        public void HourlyRate_Ignored_WhenTypeDoesNotSupportHours()
        {
            var r = RentalPriceCalculator.Calculate(Rules(PricingUnits.Default, hourly: 30m), Pickup, Pickup.AddHours(3));

            Assert.True(r.IsSuccess);
            Assert.Equal(200m, r.Data.Subtotal);
        }

        // ═══ نهاية الأسبوع (السبت والأحد في الإمارات) ═══

        private static PricingRules Weekend(decimal percent) => new()
        {
            SupportedUnits = PricingUnits.Default, CurrencyCode = "AED", CurrencyDecimals = 2,
            DailyRate = 200m, WeeklyRate = 1200m, SecurityDeposit = 0, WeekendPercent = percent
        };

        [Fact]
        public void Weekend_AdjustsSaturdayAndSunday_OnDailyRate()
        {
            var friday = new DateTime(2026, 12, 4, 10, 0, 0);
            Assert.Equal(DayOfWeek.Friday, friday.DayOfWeek);

            var r = RentalPriceCalculator.Calculate(Weekend(20m), friday, friday.AddDays(3));

            Assert.True(r.IsSuccess);
            Assert.Equal(200m + 240m + 240m, r.Data.Subtotal);
            Assert.Equal(2, r.Data.Lines.Count);
        }

        [Fact]
        public void Weekend_DoesNotTouchWeeklyPackage()
        {
            var friday = new DateTime(2026, 12, 4, 10, 0, 0);
            var r = RentalPriceCalculator.Calculate(Weekend(20m), friday, friday.AddDays(7));

            Assert.True(r.IsSuccess);
            Assert.Equal(PricingUnits.Weekly, r.Data.PricingUnit);
            Assert.Equal(1200m, r.Data.Subtotal);
        }

        [Fact]
        public void Weekend_StacksOnSeason()
        {
            var saturday = new DateTime(2026, 12, 5, 10, 0, 0);
            var rules = new PricingRules
            {
                SupportedUnits = PricingUnits.Default, CurrencyCode = "AED", CurrencyDecimals = 2, DailyRate = 200m, WeekendPercent = 10m,
                Seasons = new[] { new SeasonRule("ديسمبر", new DateOnly(2026, 12, 1), new DateOnly(2026, 12, 31), 50m) }
            };

            var r = RentalPriceCalculator.Calculate(rules, saturday, saturday.AddDays(1));
            Assert.Equal(330m, r.Data.Subtotal);      // 200 × 1.5 × 1.1
        }

        [Fact]
        public void ReturnBeforePickup_Fails()
            => Assert.False(RentalPriceCalculator.Calculate(Rules(), Pickup, Pickup.AddHours(-1)).IsSuccess);

        [Fact]
        public void LongerThanHardLimit_Fails()
            => Assert.False(RentalPriceCalculator.Calculate(Rules(), Pickup, Pickup.AddDays(366)).IsSuccess);

        [Fact]
        public void BelowVehicleMinimumDays_Fails()
            => Assert.False(RentalPriceCalculator.Calculate(Rules(minDays: 3), Pickup, Pickup.AddDays(2)).IsSuccess);

        [Fact]
        public void AboveVehicleMaximumDays_Fails()
            => Assert.False(RentalPriceCalculator.Calculate(Rules(maxDays: 5), Pickup, Pickup.AddDays(6)).IsSuccess);

        [Fact]
        public void NoRates_Fails()
            => Assert.False(RentalPriceCalculator.Calculate(Rules(daily: null, weekly: null, monthly: null), Pickup, Pickup.AddDays(1)).IsSuccess);

        [Fact]
        public void WeeklyOnlyVehicle_RejectsShortRental()
            => Assert.False(RentalPriceCalculator.Calculate(Rules(daily: null, monthly: null), Pickup, Pickup.AddDays(3)).IsSuccess);
    }
}
