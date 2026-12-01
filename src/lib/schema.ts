import { z } from 'zod';
import { normalizePhone } from './phone';

export const appointmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Enter your full name so we know who to ask for.')
    .max(120, 'Use 120 characters or fewer for your name.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Enter a phone number so we can call you back.')
    .refine((value) => normalizePhone(value) !== null, {
      message: 'Enter a phone number with 11 digits, for example 0803 385 8033.',
    }),
  email: z
    .string()
    .trim()
    .max(160, 'Use 160 characters or fewer for your email address.')
    .refine((value) => value === '' || z.string().email().safeParse(value).success, {
      message: 'Enter an email address like name@example.com, or leave it empty.',
    }),
  service: z.string().min(1, 'Choose a service, or choose Not sure.'),
  day: z.string(),
  message: z.string().max(500, 'Shorten your message to 500 characters or fewer.'),
  consent: z.boolean().refine((value) => value === true, {
    message: 'Tick the box so we know we may contact you about this request.',
  }),
  // Honeypot: intentionally unconstrained so a filled field is handled in code,
  // not shown to the visitor as a validation error.
  company: z.string(),
});

export type AppointmentValues = z.infer<typeof appointmentSchema>;

export const emptyAppointment: AppointmentValues = {
  name: '',
  phone: '',
  email: '',
  service: '',
  day: '',
  message: '',
  consent: false,
  company: '',
};
