// أشكال الرد العامة من WebApi (مطابقة لـ Shared/Responses و PagedResultDto)
export interface ApiEnvelope<T> {
  data: T | null;
  errors: unknown;
  message: string | null;
  statusCode: string;
  code?: string | null;     // رمز ثابت للخطأ (validation, not_found, rate_limited, server_error...)
  traceId?: string | null;  // يطابق سجلات الخادم - يذكر للدعم
}

export interface Paged<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface Lookup {
  id: number;
  name: string;
}
