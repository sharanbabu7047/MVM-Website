import { useEffect, useRef, useState } from 'react';
import { Clock, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import { enquiryTopics, schoolConfig } from '../config/school';
import { buildMailtoHref, submitForm } from '../utils/api';
import { validateEmail, validateName, validatePhone } from '../utils/validation';
import {
  BotanicalAccent,
  ButtonLink,
  Container,
  Eyebrow,
  FormField,
  Reveal,
  SubmissionResult,
  buttonClass,
  inputClass,
} from './Primitives';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

function validateField(field, value) {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      return validateName(trimmed);
    case 'email':
      return validateEmail(trimmed);
    case 'phone':
      return validatePhone(trimmed);
    case 'subject':
      return trimmed ? undefined : 'Please choose a topic.';
    case 'message':
      if (!trimmed) return 'Please write your message.';
      if (trimmed.length < 10) return 'Message must be at least 10 characters.';
      return undefined;
    default:
      return undefined;
  }
}

function buildSubject(form) {
  return `Website contact form: ${form.subject} — ${form.name.trim()}`;
}

function EnquiryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touchedSubmit, setTouchedSubmit] = useState(false);
  const [status, setStatus] = useState('editing');
  const [errorMessage, setErrorMessage] = useState('');
  const honeyRef = useRef(null);

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
    }
  };

  const handleBlur = (field) => () => {
    if (touchedSubmit) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, form[field]) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setTouchedSubmit(true);
    const nextErrors = {};
    for (const key of Object.keys(form)) {
      const err = validateField(key, form[key]);
      if (err) nextErrors[key] = err;
    }
    setErrors(nextErrors);

    const firstInvalid = Object.keys(form).find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    setErrorMessage('');
    const result = await submitForm('/api/contact', {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
      _honey: honeyRef.current?.value ?? '',
    });

    setErrorMessage(result.errorMessage);
    setStatus(result.ok ? 'sent' : 'failed');
  };

  const a11yProps = (field) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `enquiry-${field}-error` : undefined,
  });

  if (status === 'sent' || status === 'failed') {
    const mailto = buildMailtoHref(buildSubject(form), [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Topic: ${form.subject}`,
      '',
      form.message.trim(),
    ]);

    return (
      <SubmissionResult sent={status === 'sent'} errorMessage={errorMessage} mailtoHref={mailto}>
        <button
          type="button"
          onClick={() => {
            if (status === 'sent') {
              setForm(INITIAL_FORM);
              setTouchedSubmit(false);
            }
            setStatus('editing');
          }}
          className={buttonClass('outline')}
        >
          {status === 'sent' ? 'Send another enquiry' : 'Back to the form'}
        </button>
      </SubmissionResult>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="enquiry-name" label="Name" error={errors.name} required>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            className={inputClass(Boolean(errors.name))}
            required
            {...a11yProps('name')}
          />
        </FormField>

        <FormField id="enquiry-phone" label="Mobile Number" error={errors.phone} required>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={handleChange('phone')}
            onBlur={handleBlur('phone')}
            className={inputClass(Boolean(errors.phone))}
            required
            {...a11yProps('phone')}
          />
        </FormField>
      </div>

      <FormField id="enquiry-email" label="Email" error={errors.email} required>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange('email')}
          onBlur={handleBlur('email')}
          className={inputClass(Boolean(errors.email))}
          required
          {...a11yProps('email')}
        />
      </FormField>

      <FormField id="enquiry-subject" label="Enquiry About" error={errors.subject} required>
        <select
          id="enquiry-subject"
          name="subject"
          value={form.subject}
          onChange={handleChange('subject')}
          onBlur={handleBlur('subject')}
          className={inputClass(Boolean(errors.subject))}
          required
          {...a11yProps('subject')}
        >
          <option value="" disabled>
            Select a topic
          </option>
          {enquiryTopics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="enquiry-message" label="Message" error={errors.message} required>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          placeholder="How can we help you?"
          value={form.message}
          onChange={handleChange('message')}
          onBlur={handleBlur('message')}
          className={`${inputClass(Boolean(errors.message))} resize-y`}
          required
          {...a11yProps('message')}
        />
      </FormField>

      {/* Unobtrusive honeypot for automated spam bots */}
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
        className={buttonClass('primary', 'w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto')}
      >
        {status === 'sending' ? 'Sending…' : 'Request Callback'}
        <Send className="size-4" aria-hidden="true" />
      </button>

      <p role="status" className="sr-only">
        {status === 'sending' ? 'Sending your enquiry' : ''}
      </p>
    </form>
  );
}

function MapEmbed({ src, title }) {
  const wrapperRef = useRef(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;

    let width = el.clientWidth;
    let timer;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (Math.abs(el.clientWidth - width) >= 40) {
          width = el.clientWidth;
          setReloadKey((k) => k + 1);
        }
      }, 400);
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="overflow-hidden rounded-3xl border border-mist-200">
      <iframe
        key={reloadKey}
        title={title}
        src={src}
        className="block h-[22rem] w-full sm:h-[26rem] lg:h-[30rem]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

const linkHoverClass = 'transition-colors duration-200 hover:text-forest-700';

export function ContactSection() {
  const contactCards = [
    {
      icon: Phone,
      label: 'Mobile Number',
      content: (
        <>
          {schoolConfig.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className={`block ${linkHoverClass}`}>
              {phone.display}
            </a>
          ))}
        </>
      ),
    },
    {
      icon: Mail,
      label: 'Email',
      content: (
        <a href={`mailto:${schoolConfig.email}`} className={linkHoverClass}>
          {schoolConfig.email}
        </a>
      ),
    },
    {
      icon: MapPin,
      label: 'Address',
      content: (
        <address className="not-italic">
          <h3 className="text-lg font-semibold text-forest-800">{schoolConfig.address.name},</h3>
          {schoolConfig.address.street},
          <br />
          {schoolConfig.address.area},
          <br />
          {schoolConfig.address.city}
        </address>
      ),
    },
    {
      icon: Globe,
      label: 'Website',
      content: (
        <a href={schoolConfig.website.href} target="_blank" rel="noopener noreferrer" className={linkHoverClass}>
          {schoolConfig.website.display}
        </a>
      ),
    },
    {
      icon: Clock,
      label: 'Admission Office',
      content: <>{schoolConfig.officeHours}</>,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-white to-mist-200 py-20 sm:py-24 lg:py-28"
      aria-labelledby="contact-title"
    >
      <BotanicalAccent variant="vine" className="right-4 top-8 hidden w-72 text-leaf-500/25 lg:block" />

      <Container className="relative">
        <Reveal className="max-w-2xl">
          <Eyebrow className="text-saffron-700">Contact Us</Eyebrow>
          <h2 id="contact-title" className="mt-5 text-3xl font-semibold sm:text-4xl">
            Let’s Connect
          </h2>
          <p className="mt-6 text-justify text-ink-soft">
            We’d love to hear from you. Reach out for enquiries, admissions or any questions.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <ul className="space-y-7">
            {contactCards.map(({ icon: Icon, label, content }, idx) => (
              <Reveal key={label} as="li" delay={idx * 90} className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-forest-700">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">{label}</p>
                  <div className="mt-1.5 font-medium text-forest-800">{content}</div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal
            delay={150}
            className="rounded-3xl border border-mist-200 bg-white p-6 shadow-[0_10px_30px_-12px_rgb(18_63_25/0.15)] sm:p-9"
          >
            <h3 className="text-2xl font-semibold">Request a Callback</h3>
            <p className="mt-2 text-sm text-ink-soft">
              Share your details and we will contact you within 1 working day.
            </p>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>

        <div className="mt-20 lg:mt-24">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h3 className="text-2xl font-semibold sm:text-3xl">Find us</h3>
              <ButtonLink href={schoolConfig.mapLinkUrl} external variant="outline" arrow>
                Open in Google Maps
              </ButtonLink>
            </div>
          </Reveal>
          <MapEmbed title={`Map showing the location of ${schoolConfig.fullName}`} src={schoolConfig.mapEmbedUrl} />
        </div>
      </Container>
    </section>
  );
}
