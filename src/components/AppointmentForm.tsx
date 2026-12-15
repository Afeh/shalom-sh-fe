import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { publishedServices } from '../content/services';
import { primaryPhone, site } from '../content/site';
import { track } from '../lib/analytics';
import { formatLocalPhone, normalizePhone } from '../lib/phone';
import { emptyAppointment, appointmentSchema, type AppointmentValues } from '../lib/schema';
import { whatsappUrl } from '../lib/scroll';
import { Button } from './Button';
import { CheckboxField, SelectField, TextField, TextareaField } from './Fields';
import styles from './AppointmentForm.module.css';

type Status = 'idle' | 'success' | 'fallback';

type Preselect = { service: string; nonce: number };

type AppointmentFormProps = {
  preselect?: Preselect;
  onOpenPrivacy: () => void;
};

const FIELD_ORDER = ['name', 'phone', 'email', 'service', 'day', 'message', 'consent'] as const;

const formCopy = site.contact.form;

export function AppointmentForm({ preselect, onOpenPrivacy }: AppointmentFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [summary, setSummary] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [lastValues, setLastValues] = useState<AppointmentValues | null>(null);

  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const mountedAt = useRef(Date.now());
  const started = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentValues>({
    resolver: zodResolver(appointmentSchema),
    mode: 'onBlur',
    defaultValues: { ...emptyAppointment },
  });

  const [searchParams] = useSearchParams();

  const serviceOptions = useMemo(
    () => [
      ...publishedServices.map((service) => ({ value: service.id, label: service.name })),
      { value: 'not-sure', label: formCopy.serviceNotSure },
    ],
    [],
  );

  useEffect(() => {
    if (!preselect) return;
    setValue('service', preselect.service);
  }, [preselect, setValue]);

  // Links from the services page carry ?service=<id>; select it when it matches.
  const requestedService = searchParams.get('service');
  useEffect(() => {
    if (!requestedService) return;
    if (serviceOptions.some((option) => option.value === requestedService)) {
      setValue('service', requestedService);
    }
  }, [requestedService, serviceOptions, setValue]);

  useEffect(() => {
    if (summary.length > 0) summaryRef.current?.focus();
  }, [summary]);

  useEffect(() => {
    if (status !== 'idle') resultRef.current?.focus();
  }, [status]);

  const onValid = async (values: AppointmentValues) => {
    setSummary([]);
    setFormError(null);

    // Honeypot: a real visitor never fills this hidden field. Ignore silently.
    if (values.company.trim() !== '') return;

    if (Date.now() - mountedAt.current < 2500) {
      setFormError(formCopy.tooFast);
      track('form_error', { reason: 'too-fast' });
      return;
    }

    const normalized = {
      ...values,
      phone: normalizePhone(values.phone) ?? values.phone,
    };

    setLastValues(normalized);

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
    if (!endpoint) {
      setStatus('fallback');
      track('form_error', { reason: 'no-endpoint' });
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: normalized.name,
          phone: normalized.phone,
          email: normalized.email,
          service: normalized.service,
          day: normalized.day,
          message: normalized.message,
          consent: normalized.consent,
          submittedAt: new Date().toISOString(),
          source: 'website',
        }),
      });

      if (!response.ok) throw new Error(`Request failed with ${response.status}`);

      setStatus('success');
      track('form_submit');
      reset({ ...emptyAppointment });
      mountedAt.current = Date.now();
    } catch {
      setStatus('fallback');
      track('form_error', { reason: 'request-failed' });
    }
  };

  const onInvalid = (formErrors: FieldErrors<AppointmentValues>) => {
    const messages = FIELD_ORDER.flatMap((key) => {
      const field = formErrors as Record<string, { message?: string } | undefined>;
      const message = field[key]?.message;
      return typeof message === 'string' ? [message] : [];
    });

    setSummary(messages);
    track('form_error', { reason: 'validation' });
  };

  const onFormStart = () => {
    if (started.current) return;
    started.current = true;
    track('form_start');
  };

  if (status === 'success' && lastValues) {
    return (
      <div className={styles.result} ref={resultRef} tabIndex={-1} role="status">
        <p className={styles.resultTitle}>
          {formCopy.successTitle.replace('{phone}', formatLocalPhone(lastValues.phone))}
        </p>
        <p className={styles.resultBody}>{formCopy.successUrgent}</p>
        <div className={styles.resultActions}>
          <Button
            variant="emergency"
            href={primaryPhone.tel}
            icon={<Phone size={20} strokeWidth={1.75} />}
            onClick={() => track('call_click', { number: 'primary', location: 'form-success' })}
          >
            {formCopy.callNow}
          </Button>
        </div>
      </div>
    );
  }

  if (status === 'fallback' && lastValues) {
    const details = [
      `Name: ${lastValues.name}`,
      `Phone: ${formatLocalPhone(lastValues.phone)}`,
      `Service: ${serviceOptions.find((option) => option.value === lastValues.service)?.label ?? lastValues.service}`,
      lastValues.day ? `Preferred day: ${lastValues.day}` : null,
      lastValues.message ? `Message: ${lastValues.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const fallbackMessage = `${formCopy.whatsappMessage}\n${details}`;

    return (
      <div className={styles.result} ref={resultRef} tabIndex={-1} role="alert">
        <p className={styles.resultTitle}>{formCopy.fallbackTitle}</p>
        <p className={styles.resultBody}>{formCopy.fallbackBody}</p>
        <div className={styles.resultActions}>
          <Button
            variant="emergency"
            href={primaryPhone.tel}
            icon={<Phone size={20} strokeWidth={1.75} />}
            onClick={() => track('call_click', { number: 'primary', location: 'form-fallback' })}
          >
            {formCopy.callNow}
          </Button>
          <Button
            variant="outline"
            href={whatsappUrl(site.whatsapp.number, fallbackMessage)}
            external
            onClick={() => track('whatsapp_click', { location: 'form-fallback' })}
          >
            {formCopy.whatsappFallback}
          </Button>
        </div>
        <button
          type="button"
          className={styles.linkButton}
          onClick={() => {
            setStatus('idle');
            setFormError(null);
          }}
        >
          {formCopy.tryAgain}
        </button>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      noValidate
      onFocus={onFormStart}
      onSubmit={handleSubmit(onValid, onInvalid)}
    >
      {summary.length > 0 ? (
        <div className={styles.summary} ref={summaryRef} tabIndex={-1} role="alert">
          <p className={styles.summaryTitle}>
            <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
            {formCopy.summaryTitle}
          </p>
          <ul className={styles.summaryList}>
            {summary.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {formError ? <p className={styles.formError}>{formError}</p> : null}

      <p className={styles.required}>{formCopy.requiredNote}</p>

      <TextField
        id="appt-name"
        label={`${formCopy.name} *`}
        autoComplete="name"
        error={errors.name?.message}
        {...register('name')}
      />

      <div className={styles.row}>
        <TextField
          id="appt-phone"
          label={`${formCopy.phone} *`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          helper={formCopy.phoneHint}
          error={errors.phone?.message}
          {...register('phone')}
        />
        <TextField
          id="appt-email"
          label={formCopy.email}
          optional
          type="email"
          inputMode="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className={styles.row}>
        <SelectField
          id="appt-service"
          label={`${formCopy.service} *`}
          placeholder={formCopy.servicePlaceholder}
          options={serviceOptions}
          error={errors.service?.message}
          {...register('service')}
        />
        <TextField
          id="appt-day"
          label={formCopy.day}
          optional
          type="date"
          autoComplete="off"
          error={errors.day?.message}
          {...register('day')}
        />
      </div>

      <TextareaField
        id="appt-message"
        label={formCopy.message}
        optional
        rows={4}
        maxLength={500}
        helper={formCopy.messageHelper}
        error={errors.message?.message}
        {...register('message')}
      />

      <CheckboxField
        id="appt-consent"
        label={`${formCopy.consent} *`}
        error={errors.consent?.message}
        extra={
          <button type="button" className={styles.linkButton} onClick={onOpenPrivacy}>
            {formCopy.consentPrivacyLink}
          </button>
        }
        {...register('consent')}
      />

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="appt-company">Company</label>
        <input id="appt-company" tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      <Button type="submit" variant="primary" className={styles.submit} disabled={isSubmitting}>
        {isSubmitting ? formCopy.sending : formCopy.submit}
      </Button>
    </form>
  );
}
