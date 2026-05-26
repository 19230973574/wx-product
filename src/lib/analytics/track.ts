/** PRD 埋点事件 — 后续可对接真实分析平台 */
export type AnalyticsEvent =
  | 'user_register_attempt'
  | 'user_register_success'
  | 'user_activate_email_sent'
  | 'user_activate_success'
  | 'user_login_attempt'
  | 'user_login_success'
  | 'user_login_failed'
  | 'user_reset_password_request'
  | 'user_reset_password_success'

export function trackEvent(
  event: AnalyticsEvent,
  payload?: Record<string, string | number | boolean>,
): void {
  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, payload)
  }
}
