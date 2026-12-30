namespace Shared.Services
{
    // ═══════════════════════════════════════════════════════════
    // التوصيل (نطاق ورسوم لكل فرع):
    //   Delivery: تسليم المركبة لعنوان العميل وقت الاستلام
    //   Collection: استلامها من عنوان العميل وقت الإرجاع
    // الرسوم = رسم أساسي + سعر الكيلومتر × المسافة (مقربة لأعلى) - المسافة تقديرية بخط مستقيم × معامل الطرق
    // ═══════════════════════════════════════════════════════════
    public static class DeliveryKinds
    {
        public const int Delivery = 1;
        public const int Collection = 2;

        public static string Label(int kind) => kind == Collection ? "استلام من العميل" : "توصيل للعميل";
    }

    public static class DeliveryTaskStatus
    {
        public const int Scheduled = 0;
        public const int OnTheWay = 1;
        public const int Done = 2;

        public static string Label(int status) => status switch
        {
            OnTheWay => "في الطريق",
            Done => "تم",
            _ => "مجدول"
        };
    }

    public static class DeliveryRules
    {
        public const decimal RoadFactor = 1.3m;          // الطريق الفعلي أطول من الخط المستقيم
        public const decimal DefaultRadiusKm = 50m;      // حين لا يحدد الفرع نطاقاً
        public const int MaxAddressLength = 300;
    }
}
