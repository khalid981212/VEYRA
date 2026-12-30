using BL.Common;
using BL.Pricing;

namespace Veyra.Tests.Rules
{
    // الإلغاء والاسترداد، رسوم التأخير، التوصيل، وصلاحية فترة الحجز
    public class BookingPoliciesTests
    {
        private static readonly DateTime Pickup = new(2026, 12, 10, 10, 0, 0);

        [Theory]
        [InlineData(48, 100)]    // قبل المهلة المجانية
        [InlineData(24, 100)]    // على حدّها بالضبط
        [InlineData(10, 50)]     // بعد المهلة: نسبة الشركة
        [InlineData(0, 0)]       // وقت الاستلام
        [InlineData(-5, 0)]      // بعده
        public void CustomerRefund_FollowsFreeWindow(int hoursBefore, int expected)
            => Assert.Equal(expected, BookingPolicies.CustomerRefundPercent(Pickup, Pickup.AddHours(-hoursBefore), 24, 50));

        [Fact]
        public void CustomerRefund_ClampsCompanyPercent()
        {
            Assert.Equal(100, BookingPolicies.CustomerRefundPercent(Pickup, Pickup.AddHours(-1), 24, 150));
            Assert.Equal(0, BookingPolicies.CustomerRefundPercent(Pickup, Pickup.AddHours(-1), 24, -10));
        }

        [Fact]
        public void LateFee_ZeroWithinGrace()
            => Assert.Equal((0m, 0), BookingPolicies.LateFee(Pickup, Pickup.AddMinutes(59), 59, 30m, 200m, null));

        [Fact]
        public void LateFee_ChargesEachStartedHour()
            => Assert.Equal((60m, 2), BookingPolicies.LateFee(Pickup, Pickup.AddMinutes(61), 30, 30m, 200m, null));

        [Fact]
        public void LateFee_CappedAtDailyRatePerDay()
        {
            Assert.Equal((200m, 10), BookingPolicies.LateFee(Pickup, Pickup.AddHours(10), 59, 30m, 200m, null));
            Assert.Equal((260m, 26), BookingPolicies.LateFee(Pickup, Pickup.AddHours(26), 59, 30m, 200m, null));
        }

        [Fact]
        public void LateFee_WithoutHourlyRate_UsesQuarterDay()
            => Assert.Equal((150m, 3), BookingPolicies.LateFee(Pickup, Pickup.AddHours(3), 59, null, 200m, null));

        [Fact]
        public void LateFee_WeeklyOnly_DerivesDailyRate()
            => Assert.Equal((100m, 2), BookingPolicies.LateFee(Pickup, Pickup.AddHours(2), 59, null, null, 1400m));

        [Fact]
        public void LateFee_NoRates_IsZero()
            => Assert.Equal((0m, 0), BookingPolicies.LateFee(Pickup, Pickup.AddHours(5), 59, null, null, null));

        [Fact]
        public void Delivery_FeeRoundsDistanceUp()
        {
            Assert.Equal(50m + 3m * 11, DeliveryPricing.Fee(50m, 3m, 10.2m, 2));
            Assert.Equal(50m, DeliveryPricing.Fee(50m, null, 10.2m, 2));
        }

        [Fact]
        public void Delivery_DistanceIsSymmetric_AndZeroForSamePoint()
        {
            var a = DeliveryPricing.DistanceKm(25.2048m, 55.2708m, 25.0657m, 55.1713m);
            var b = DeliveryPricing.DistanceKm(25.0657m, 55.1713m, 25.2048m, 55.2708m);

            Assert.Equal(a, b);
            Assert.InRange(a, 20m, 35m);      // وسط دبي ← المارينا (خط مستقيم ~18 كم × معامل الطريق)
            Assert.Equal(0m, DeliveryPricing.DistanceKm(25.2m, 55.2m, 25.2m, 55.2m));
        }

        [Theory]
        [InlineData(25.2, 55.2, true)]
        [InlineData(0, 0, false)]          // الإحداثيات الافتراضية لا تُقبل
        [InlineData(91, 55, false)]
        [InlineData(25, 181, false)]
        public void Delivery_ValidCoordinates(double lat, double lng, bool expected)
            => Assert.Equal(expected, DeliveryPricing.ValidCoordinates((decimal)lat, (decimal)lng));

        [Fact]
        public void Period_MustBePositive_AndWithinLimit()
        {
            Assert.Null(AvailabilityRules.ValidatePeriod(Pickup, Pickup.AddDays(3)));
            Assert.NotNull(AvailabilityRules.ValidatePeriod(Pickup, Pickup));
            Assert.NotNull(AvailabilityRules.ValidatePeriod(Pickup, Pickup.AddDays(RentalLimits.MaxDays + 1)));
        }
    }
}
