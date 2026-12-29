import { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { classOptions, schoolConfig } from '../config/school';
import { buildMailtoHref, submitForm } from '../utils/api';
import { validateEmail, validateName, validatePhone } from '../utils/validation';
import { FormField, SubmissionResult, buttonClass, inputClass } from './Primitives';

const INITIAL_APPLY = {
  name: '',
  email: '',
  phone: '',
  className: '',
  message: '',
};

function validateApplyField(field, value) {
  switch (field) {
    case 'name':
      return validateName(value);
    case 'email':
      return validateEmail(value);
    case 'phone':
      return validatePhone(value);
    case 'className':
      return value ? undefined : 'Please select the class.';
    case 'message':
      return value.trim() ? undefined : 'Please write your message.';
    default:
      return undefined;
  }
}

function buildApplySubject(form) {
  return `Admission enquiry ${schoolConfig.academicYear.replace(/\s/g, '')} — ${form.className} — ${form.name.trim()}`;
}

function ApplyForm({ onClose }) {
  const [form, setForm] = useState(INITIAL_APPLY);
  const [errors, setErrors] = useState({});
  const [touchedSubmit, setTouchedSubmit] = useState(false);
  const [status, setStatus] = useState('editing');
  const [errorMessage, setErrorMessage] = useState('');
  const honeyRef = useRef(null);

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateApplyField(field, val) }));
    }
  };

  const handleBlur = (field) => () => {
    if (touchedSubmit) {
      setErrors((prev) => ({ ...prev, [field]: validateApplyField(field, form[field]) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setTouchedSubmit(true);
    const nextErrors = {};
    for (const key of Object.keys(form)) {
      const err = validateApplyField(key, form[key]);
      if (err) nextErrors[key] = err;
    }
    setErrors(nextErrors);

    const firstInvalid = Object.keys(form).find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`apply-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    setErrorMessage('');
    const result = await submitForm('/api/admissions', {
      parent_name: form.name.trim(),
      student_name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      grade_interest: form.className,
      message: form.message.trim(),
      _honey: honeyRef.current?.value ?? '',
    });

    setErrorMessage(result.errorMessage);
    setStatus(result.ok ? 'sent' : 'failed');
  };

  const a11yProps = (field) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `apply-${field}-error` : undefined,
  });

  if (status === 'sent' || status === 'failed') {
    const mailto = buildMailtoHref(buildApplySubject(form), [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Class: ${form.className}`,
      '',
      form.message.trim(),
    ]);

    return (
      <SubmissionResult sent={status === 'sent'} errorMessage={errorMessage} mailtoHref={mailto}>
        {status === 'failed' && (
          <button type="button" onClick={() => setStatus('editing')} className={buttonClass('outline')}>
            Back to the form
          </button>
        )}
        <button type="button" onClick={onClose} className={buttonClass(status === 'sent' ? 'primary' : 'outline')}>
          Close
        </button>
      </SubmissionResult>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
        <FormField id="apply-name" label="Name" error={errors.name} required>
          <input
            id="apply-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Parent / guardian name"
            value={form.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            className={inputClass(Boolean(errors.name), true)}
            required
            {...a11yProps('name')}
          />
        </FormField>

        <FormField id="apply-email" label="Email Address" error={errors.email} required>
          <input
            id="apply-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            className={inputClass(Boolean(errors.email), true)}
            required
            {...a11yProps('email')}
          />
        </FormField>
      </div>

      <div className="grid gap-3 min-[360px]:grid-cols-2 sm:gap-5">
        <FormField id="apply-phone" label="Mobile Number" error={errors.phone} required>
          <input
            id="apply-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Mobile number"
            value={form.phone}
            onChange={handleChange('phone')}
            onBlur={handleBlur('phone')}
            className={inputClass(Boolean(errors.phone), true)}
            required
            {...a11yProps('phone')}
          />
        </FormField>

        <FormField id="apply-className" label="Class applying for" error={errors.className} required>
          <select
            id="apply-className"
            name="class"
            value={form.className}
            onChange={handleChange('className')}
            onBlur={handleBlur('className')}
            className={inputClass(Boolean(errors.className), true)}
            required
            {...a11yProps('className')}
          >
            <option value="" disabled>
              Select class
            </option>
            {classOptions.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField id="apply-message" label="Message" error={errors.message} required>
        <textarea
          id="apply-message"
          name="message"
          rows={4}
          placeholder="Any questions for us?"
          value={form.message}
          onChange={handleChange('message')}
          onBlur={handleBlur('message')}
          className={`${inputClass(Boolean(errors.message), true)} h-16 resize-y sm:h-auto`}
          required
          {...a11yProps('message')}
        />
      </FormField>

      <input
        ref={honeyRef}
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={status === 'sending'}
        className={buttonClass('primary', 'w-full disabled:cursor-wait disabled:opacity-60')}
      >
        {status === 'sending' ? 'Sending…' : 'Apply for Admission'}
        <Send className="size-4" aria-hidden="true" />
      </button>

      <p role="status" className="sr-only">
        {status === 'sending' ? 'Sending your enquiry' : ''}
      </p>

      <p className="text-center text-xs text-ink-soft">Our Admissions team will be in touch with you shortly.</p>
    </form>
  );
}

export function ApplyModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector('input, select, textarea')?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="apply-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2.5rem)] max-w-[22rem] overflow-y-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-forest-950/60 sm:max-w-lg sm:rounded-3xl"
    >
      <div className="p-4 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-700 max-sm:text-[11px]">
              Apply Now
            </p>
            <h2 id="apply-title" className="mt-1.5 text-lg font-semibold leading-snug sm:mt-3 sm:text-3xl">
              Admissions Open{' '}
              <span className="whitespace-nowrap">{schoolConfig.academicYear.replace(/\s/g, '')}</span>
            </h2>
            <p className="mt-1 text-xs text-ink-soft sm:text-sm">{schoolConfig.classes}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admission form"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-mist-300 text-forest-800 transition-colors hover:bg-mist-100 sm:size-10"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 sm:mt-7">{open && <ApplyForm onClose={onClose} />}</div>
      </div>
    </dialog>
  );
}
