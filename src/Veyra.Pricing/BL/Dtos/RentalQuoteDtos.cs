namespace BL.Dtos
{
    // ===== عرض السعر =====

    public class RentalQuoteLineDto
    {
        public string Label { get; set; } = null!;
        public int Quantity { get; set; }
        public string UnitLabel { get; set; } = null!;     // ساعة / يوم
        public decimal UnitPrice { get; set; }
        public decimal Total { get; set; }
    }

    public class RentalQuoteDto
    {
        public string CurrencyCode { get; set; } = null!;
        public DateTime PickupAt { get; set; }
        public DateTime ReturnAt { get; set; }
        public int PricingUnit { get; set; }               // PricingUnits المطبقة
        public int BillableHours { get; set; }
        public int BillableDays { get; set; }
        public List<RentalQuoteLineDto> Lines { get; set; } = new();
        public decimal Subtotal { get; set; }
        public decimal SecurityDeposit { get; set; }
        public int? IncludedKm { get; set; }               // null = غير محدود
        public decimal? ExtraKmFee { get; set; }
    }
}
