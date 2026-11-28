/**
 * ============================================================================
 * CONTACT.JSX — enquiry page (rebuilt in Phase 6)
 * ============================================================================
 * Submission: EmailJS, exactly as before (same env vars, see README):
 *   VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
 * Every template variable the old form sent is still sent (from_name,
 * from_email, company_name, project_type, project_type_label, message,
 * submitted_at, reply_to, name, email, company, projectType), so the
 * existing EmailJS template keeps working. `message` contains the full
 * enquiry including the new fields. New variables are also sent for a
 * richer template later: phone, business_type, enquiry_type,
 * requirement_category, product_interest.
 *
 * Honesty rules
 * - "Sent" is shown only after EmailJS confirms delivery.
 * - If EmailJS is not configured or fails, the visitor is told the message
 *   was NOT sent and is offered a pre-filled email instead.
 *
 * Deep links: /contact?type=product|custom|general&interest=<product slug>
 * The original page is in the dated backup folder.
 * ============================================================================
 */
import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  Boxes, Code2, MessageSquare, Mail, Phone, MapPin, MessageCircle,
  Loader2, CheckCircle2, AlertTriangle, ArrowRight,
} from 'lucide-react';
import Seo from '../seo/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Field from '../components/form/Field';
import { companyInfo } from '../data/siteData';
import { products } from '../data/products';
import { afterEnquiry } from '../data/customSoftware';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

const ENQUIRY_TYPES = [
  {
    value: 'product',
    label: 'Product enquiry',
    icon: Boxes,
    hint: 'Demo, early access or interest in an Anjaya product',
    categories: ['Request a demo', 'Register interest', 'Early access', 'Question about a product'],
  },
  {
    value: 'custom',
    label: 'Custom software project',
    icon: Code2,
    hint: 'Something built or improved for your business',
    categories: [
      'Custom web application',
      'Business management system',
      'CRM or ERP-style application',
      'Backend API development',
      'Third-party integration',
      'Workflow automation',
      'Internal dashboard',
      'Enhance existing software',
      'Maintenance and support',
      'Not sure yet',
    ],
  },
  {
    value: 'general',
    label: 'General enquiry',
    icon: MessageSquare,
    hint: 'Partnerships, integrations or anything else',
    categories: ['Partnership', 'Integration with our products', 'Other'],
  },
];

const BUSINESS_TYPES = [
  'Real estate',
  'Professional services / consulting',
  'Trading and distribution',
  'Retail',
  'IT and technology services',
  'Manufacturing',
  'Startup',
  'Other',
];

const emailJs = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const isEmailJsConfigured = Boolean(emailJs.serviceId && emailJs.templateId && emailJs.publicKey);

const EMPTY = {
  name: '',
  company: '',
  email: '',
  phone: '',
  businessType: '',
  category: '',
  productInterest: '',
  message: '',
  website: '', // honeypot — real visitors never see or fill this
};

const validate = (data, type) => {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (data.phone.trim()) {
    const digits = data.phone.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(data.phone.trim()) || digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone number, e.g. +91 98765 43210.';
    }
  }
  if (!data.category) errors.category = 'Please choose what this is about.';
  if (type === 'product' && !data.productInterest) errors.productInterest = 'Please choose a product.';
  if (data.message.trim().length < 20) errors.message = 'Please describe your requirement in a little more detail (at least 20 characters).';
  return errors;
};

/** Plain-text summary used for the EmailJS `message` and the mailto fallback. */
const composeMessage = (data, typeLabel, productName) =>
  [
    `Enquiry type: ${typeLabel}`,
    `Category: ${data.category}`,
    productName && `Product: ${productName}`,
    `Name: ${data.name}`,
    `Company: ${data.company || 'Not provided'}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || 'Not provided'}`,
    `Business type: ${data.businessType || 'Not provided'}`,
    '',
    'Requirement:',
    data.message.trim(),
  ]
    .filter((line) => line !== null && line !== undefined && line !== false)
    .join('\n');

const Contact = () => {
  const [params] = useSearchParams();
  const queryType = params.get('type');
  const initialType = ENQUIRY_TYPES.some((e) => e.value === queryType)
    ? queryType
    : params.get('interest') ? 'product' : 'custom';
  const initialProduct = products.some((p) => p.slug === params.get('interest')) ? params.get('interest') : '';

  const [type, setType] = useState(initialType);
  const [data, setData] = useState({ ...EMPTY, productInterest: initialProduct });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [failure, setFailure] = useState('');
  const formRef = useRef(null);
  const resultRef = useRef(null);

  const typeConfig = ENQUIRY_TYPES.find((t) => t.value === type);
  const product = products.find((p) => p.slug === data.productInterest);

  const update = (field) => (e) => {
    setData((d) => ({ ...d, [field]: e.target.value }));
    if (errors[field]) setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const changeType = (value) => {
    setType(value);
    setData((d) => ({ ...d, category: '' }));
    setErrors((errs) => ({ ...errs, category: undefined, productInterest: undefined }));
  };

  const mailtoHref = () => {
    const subject = `${typeConfig.label}${product ? ` — ${product.name}` : ''} — ${data.name || 'Website enquiry'}`;
    const body = composeMessage(data, typeConfig.label, product?.name);
    return `mailto:${companyInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.website) return; // bot filled the honeypot: silently ignore

    const found = validate(data, type);
    setErrors(found);
    if (Object.keys(found).length) {
      // Focus the first invalid field in on-screen order.
      const order = ['productInterest', 'category', 'name', 'company', 'email', 'phone', 'businessType', 'message'];
      const firstId = order.find((id) => found[id]);
      formRef.current?.querySelector(`#${firstId}`)?.focus();
      return;
    }

    if (!isEmailJsConfigured) {
      setFailure('not-configured');
      setStatus('failed');
      requestAnimationFrame(() => resultRef.current?.focus());
      return;
    }

    setStatus('sending');
    const message = composeMessage(data, typeConfig.label, product?.name);
    const categoryLabel = `${typeConfig.label} — ${data.category}${product ? ` (${product.name})` : ''}`;

    try {
      await emailjs.send(
        emailJs.serviceId,
        emailJs.templateId,
        {
          // Variables used by the existing template
          from_name: data.name,
          from_email: data.email,
          company_name: data.company || 'Not provided',
          project_type: type,
          project_type_label: categoryLabel,
          message,
          submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          reply_to: data.email,
          name: data.name,
          email: data.email,
          company: data.company || 'Not provided',
          projectType: type,
          // New variables
          phone: data.phone || 'Not provided',
          business_type: data.businessType || 'Not provided',
          enquiry_type: typeConfig.label,
          requirement_category: data.category,
          product_interest: product?.name || 'None',
          requirement: data.message.trim(),
        },
        { publicKey: emailJs.publicKey },
      );
      setStatus('sent');
    } catch {
      setFailure('send-failed');
      setStatus('failed');
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const reset = () => {
    setData({ ...EMPTY });
    setErrors({});
    setStatus('idle');
    setFailure('');
  };

  return (
    <>
      <Seo
        title="Contact Us — Product and Custom Software Enquiries"
        description="Contact Anjaya Systems about our business software products or a custom software project. Speak directly with the founders. Email, phone and enquiry form."
        pathname="/contact"
        breadcrumbs={crumbs}
      />

      <section className="border-b border-line" aria-labelledby="contact-title">
        <div className="container-site pb-12 pt-8 sm:pt-10 lg:pb-16">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">Contact</p>
            <h1 id="contact-title" className="h-display mt-5">Talk to the people who build the software.</h1>
            <p className="lead mt-5">
              Ask about a product, describe a project, or just tell us what is slowing your business
              down. One of the founders reads every enquiry.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container-site grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          {/* ---------------- Form / result ---------------- */}
          <div className="card p-5 sm:p-8">
            {status === 'sent' ? (
              <div ref={resultRef} tabIndex={-1} className="py-6 outline-none" role="status">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" aria-hidden="true" />
                <h2 className="h-card mt-5 text-2xl">Your enquiry has been sent.</h2>
                <p className="mt-3 text-ink-600">
                  Thank you, {data.name.split(' ')[0]}. We will reply to <strong className="text-ink-900">{data.email}</strong>
                  {data.phone ? <> or call you on <strong className="text-ink-900">{data.phone}</strong></> : null}.
                </p>
                <p className="mt-3 text-sm text-ink-500">
                  If it’s urgent, you can also email {companyInfo.email} directly.
                </p>
                <button type="button" onClick={reset} className="btn btn-secondary mt-8">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby="form-note">
                <fieldset>
                  <legend className="field-label">What is this about?</legend>
                  <div className="mt-1 grid gap-3 sm:grid-cols-3">
                    {ENQUIRY_TYPES.map((t) => {
                      const Icon = t.icon;
                      const checked = type === t.value;
                      return (
                        <label
                          key={t.value}
                          className={`relative flex cursor-pointer flex-col rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-500 ${
                            checked ? 'border-ink-900 bg-paper ring-1 ring-ink-900' : 'border-line-strong hover:border-ink-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="enquiryType"
                            value={t.value}
                            checked={checked}
                            onChange={() => changeType(t.value)}
                            className="sr-only"
                          />
                          <Icon className={`h-5 w-5 ${checked ? 'text-ink-950' : 'text-ink-500'}`} aria-hidden="true" />
                          <span className="mt-3 text-[0.9375rem] font-semibold text-ink-950">{t.label}</span>
                          <span className="mt-1 text-[0.8125rem] leading-snug text-ink-500">{t.hint}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {type === 'product' && (
                    <Field id="productInterest" label="Which product?" required error={errors.productInterest}>
                      {(p) => (
                        <select {...p} value={data.productInterest} onChange={update('productInterest')}>
                          <option value="">Choose a product</option>
                          {products.map((pr) => <option key={pr.slug} value={pr.slug}>{pr.name}</option>)}
                        </select>
                      )}
                    </Field>
                  )}
                  <Field
                    id="category"
                    label={type === 'custom' ? 'Type of requirement' : 'Topic'}
                    required
                    error={errors.category}
                    className={type === 'product' ? '' : 'sm:col-span-2'}
                  >
                    {(p) => (
                      <select {...p} value={data.category} onChange={update('category')}>
                        <option value="">Choose one</option>
                        {typeConfig.categories.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    )}
                  </Field>

                  <Field id="name" label="Your name" required error={errors.name}>
                    {(p) => <input {...p} type="text" autoComplete="name" value={data.name} onChange={update('name')} />}
                  </Field>
                  <Field id="company" label="Business / company name">
                    {(p) => <input {...p} type="text" autoComplete="organization" value={data.company} onChange={update('company')} />}
                  </Field>
                  <Field id="email" label="Email" required error={errors.email}>
                    {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" value={data.email} onChange={update('email')} />}
                  </Field>
                  <Field id="phone" label="Phone" hint="If you’d prefer a call." error={errors.phone}>
                    {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" value={data.phone} onChange={update('phone')} />}
                  </Field>
                  <Field id="businessType" label="Type of business" className="sm:col-span-2">
                    {(p) => (
                      <select {...p} value={data.businessType} onChange={update('businessType')}>
                        <option value="">Choose one</option>
                        {BUSINESS_TYPES.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    )}
                  </Field>
                  <Field
                    id="message"
                    label={type === 'custom' ? 'Describe your requirement' : 'Your message'}
                    required
                    error={errors.message}
                    hint={type === 'custom'
                      ? 'How is the work done today, who would use the software, and what should change?'
                      : 'Tell us a little about your business and what you need.'}
                    className="sm:col-span-2"
                  >
                    {(p) => <textarea {...p} rows={6} value={data.message} onChange={update('message')} />}
                  </Field>

                  {/* Honeypot: hidden from people and screen readers */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="website">Leave this empty</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={data.website} onChange={update('website')} />
                  </div>
                </div>

                {status === 'failed' && (
                  <div ref={resultRef} tabIndex={-1} role="alert" className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-5 outline-none">
                    <div className="flex gap-3">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-orange-700" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-ink-950">Your enquiry has not been sent.</p>
                        <p className="mt-1 text-[0.9375rem] text-ink-700">
                          {failure === 'not-configured'
                            ? 'Our online form is not available right now.'
                            : 'Something went wrong while sending. Please try again in a moment.'}{' '}
                          You can send the same details by email instead — we have filled it in for you.
                        </p>
                        <a href={mailtoHref()} className="btn btn-primary btn-sm mt-4">
                          <Mail aria-hidden="true" /> Send by email
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p id="form-note" className="text-sm text-ink-500">
                    We use your details only to reply to this enquiry.
                  </p>
                  <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <><Loader2 className="animate-spin" aria-hidden="true" /> Sending…</>
                    ) : (
                      <>Send enquiry <ArrowRight aria-hidden="true" /></>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ---------------- Direct contact ---------------- */}
          <aside className="space-y-6" aria-label="Other ways to reach us">
            <div className="card p-6 sm:p-7">
              <h2 className="h-card text-lg">Prefer to reach us directly?</h2>
              <ul className="mt-5 space-y-4">
                <li>
                  <a href={`mailto:${companyInfo.email}`} className="group flex items-center gap-4">
                    <span className="icon-tile"><Mail aria-hidden="true" /></span>
                    <span>
                      <span className="block text-sm text-ink-500">Email</span>
                      <span className="font-semibold text-ink-950 group-hover:text-primary-700">{companyInfo.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${companyInfo.phoneIntl}`} className="group flex items-center gap-4">
                    <span className="icon-tile"><Phone aria-hidden="true" /></span>
                    <span>
                      <span className="block text-sm text-ink-500">Phone</span>
                      <span className="font-semibold text-ink-950 group-hover:text-primary-700">{companyInfo.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <span className="icon-tile"><MapPin aria-hidden="true" /></span>
                  <span>
                    <span className="block text-sm text-ink-500">Based in</span>
                    <span className="font-semibold text-ink-950">{companyInfo.location}</span>
                  </span>
                </li>
              </ul>
              {companyInfo.whatsapp && (
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp mt-6 w-full"
                >
                  <MessageCircle aria-hidden="true" /> Message us on WhatsApp
                </a>
              )}
            </div>

            <div className="rounded-[var(--radius-card)] border border-line bg-paper-2/60 p-6 sm:p-7">
              <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-ink-500">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {afterEnquiry.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-900 font-mono text-xs text-white">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-ink-950">{s.title}</h3>
                      <p className="mt-1 text-[0.9375rem] text-ink-600">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

/** Remount when the query changes (e.g. ?type=custom → ?type=product) so the
 *  form picks up the new defaults. */
const ContactPage = () => {
  const [params] = useSearchParams();
  return <Contact key={params.toString()} />;
};

export default ContactPage;
