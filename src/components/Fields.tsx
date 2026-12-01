import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { AlertCircle } from 'lucide-react';
import styles from './Fields.module.css';

type BaseProps = {
  id: string;
  label: string;
  error?: string;
  helper?: string;
  optional?: boolean;
};

function describedBy(id: string, error?: string, helper?: string): string | undefined {
  const ids = [helper ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

function FieldMessages({ id, error, helper }: { id: string; error?: string; helper?: string }) {
  return (
    <>
      {helper ? (
        <p id={`${id}-hint`} className={styles.helper}>
          {helper}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className={styles.error}>
          <AlertCircle className={styles.errorIcon} size={16} strokeWidth={2} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </>
  );
}

function Label({ id, label, optional }: { id: string; label: string; optional?: boolean }) {
  return (
    <label className={styles.label} htmlFor={id}>
      {label}
      {optional ? <span className={styles.optional}> (optional)</span> : null}
    </label>
  );
}

type TextFieldProps = BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>;

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { id, label, error, helper, optional, ...input },
  ref,
) {
  return (
    <div className={styles.field}>
      <Label id={id} label={label} optional={optional} />
      <input
        {...input}
        ref={ref}
        id={id}
        className={styles.control}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, helper)}
      />
      <FieldMessages id={id} error={error} helper={helper} />
    </div>
  );
});

type SelectFieldProps = BaseProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'children'> & {
    placeholder: string;
    options: { value: string; label: string }[];
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { id, label, error, helper, optional, placeholder, options, ...select },
  ref,
) {
  return (
    <div className={styles.field}>
      <Label id={id} label={label} optional={optional} />
      <select
        {...select}
        ref={ref}
        id={id}
        className={styles.control}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, helper)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldMessages id={id} error={error} helper={helper} />
    </div>
  );
});

type TextareaFieldProps = BaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>;

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  function TextareaField({ id, label, error, helper, optional, ...textarea }, ref) {
    return (
      <div className={styles.field}>
        <Label id={id} label={label} optional={optional} />
        <textarea
          {...textarea}
          ref={ref}
          id={id}
          className={styles.control}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, helper)}
        />
        <FieldMessages id={id} error={error} helper={helper} />
      </div>
    );
  },
);

type CheckboxFieldProps = {
  id: string;
  label: string;
  error?: string;
  extra?: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'>;

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
  function CheckboxField({ id, label, error, extra, ...checkbox }, ref) {
    return (
      <div className={styles.field}>
        <div className={styles.checkField}>
          <input
            {...checkbox}
            ref={ref}
            id={id}
            type="checkbox"
            className={styles.checkbox}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
          <div>
            <label className={styles.checkLabel} htmlFor={id}>
              {label}
            </label>
            {extra ? <span className={styles.checkExtra}>{extra}</span> : null}
          </div>
        </div>
        {error ? (
          <p id={`${id}-error`} className={styles.error}>
            <AlertCircle className={styles.errorIcon} size={16} strokeWidth={2} aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : null}
      </div>
    );
  },
);
