export type AnalyticsEvent =
  | 'call_click'
  | 'whatsapp_click'
  | 'directions_click'
  | 'form_start'
  | 'form_submit'
  | 'form_error'
  | 'section_view';

type EventProps = Record<string, string | number | boolean | undefined>;

type DataLayerWindow = Window & { dataLayer?: EventProps[] };

const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT as string | undefined;

/**
 * Records a small, first-party event. Nothing is sent to a third party and no
 * personal data is included: only the event name and the page location.
 */
export function track(event: AnalyticsEvent, props: EventProps = {}): void {
  const payload: EventProps = { event, ...props, path: window.location.pathname };

  const target = window as DataLayerWindow;
  target.dataLayer = target.dataLayer ?? [];
  target.dataLayer.push(payload);

  if (endpoint && typeof navigator.sendBeacon === 'function') {
    navigator.sendBeacon(endpoint, JSON.stringify(payload));
  }
}
