import { useEffect, useId, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from './i18n.jsx';

const EMPTY = { name: '', medium: '', portfolio: '', email: '' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryDrawer({ open, onOpenChange }) {
  const { t, direction } = useI18n();
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const uid = useId();
  const wasOpen = useRef(false);
  const doneRef = useRef(null);

  useEffect(() => {
    if (open && !wasOpen.current) {
      setForm(EMPTY);
      setErrors({});
      setStatus('idle');
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  const validate = (values) => {
    const next = {};
    if (!values.name.trim()) next.name = t.formNameError;
    if (!values.email.trim()) next.email = t.formEmailRequired;
    else if (!EMAIL.test(values.email.trim())) next.email = t.formEmailError;
    return next;
  };

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const blur = (field) => () => {
    const fieldErrors = validate(form);
    if (fieldErrors[field]) {
      setErrors((current) => ({ ...current, [field]: fieldErrors[field] }));
    }
  };

  const submit = (event) => {
    event.preventDefault();
    const fieldErrors = validate(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;
    setStatus('sending');
    window.setTimeout(() => setStatus('done'), 760);
  };

  const offset = direction === 'rtl' ? '-100%' : '100%';

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className="inquiry-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.24 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                className="inquiry-drawer"
                data-inquiry-drawer
                initial={{ x: offset }}
                animate={{ x: 0 }}
                exit={{ x: offset }}
                transition={{
                  duration: reduceMotion ? 0 : 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <header className="inquiry-head">
                  <div>
                    <p className="inquiry-kicker">{t.commissionKicker}</p>
                    <Dialog.Title className="inquiry-title">{t.commissionTitle}</Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button className="inquiry-close" type="button" aria-label={t.closeInquiry}>
                      ×
                    </button>
                  </Dialog.Close>
                </header>
                <Dialog.Description className="inquiry-intro">{t.commissionIntro}</Dialog.Description>

                {status === 'done' ? (
                  <div className="inquiry-confirmation" role="status">
                    <span className="inquiry-check" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M5 12.5 10 17l9-10"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <p className="inquiry-confirmation-title">{t.formDoneTitle}</p>
                    <p className="inquiry-confirmation-copy">{t.formDoneBody}</p>
                    <button className="inquiry-submit" type="button" ref={doneRef} onClick={() => onOpenChange(false)}>
                      {t.formClose}
                    </button>
                  </div>
                ) : (
                  <form className="inquiry-form" onSubmit={submit} noValidate>
                    <div className="inquiry-field">
                      <label htmlFor={`${uid}-name`}>
                        {t.formName} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id={`${uid}-name`}
                        name="name"
                        type="text"
                        autoComplete="organization"
                        value={form.name}
                        onChange={update('name')}
                        onBlur={blur('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                      />
                      {errors.name && (
                        <p className="inquiry-error" id={`${uid}-name-error`}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="inquiry-field">
                      <label htmlFor={`${uid}-medium`}>{t.formMedium}</label>
                      <input
                        id={`${uid}-medium`}
                        name="medium"
                        type="text"
                        value={form.medium}
                        onChange={update('medium')}
                        placeholder={t.formMediumPlaceholder}
                      />
                    </div>

                    <div className="inquiry-field">
                      <label htmlFor={`${uid}-portfolio`}>{t.formPortfolio}</label>
                      <textarea
                        id={`${uid}-portfolio`}
                        name="portfolio"
                        rows={3}
                        value={form.portfolio}
                        onChange={update('portfolio')}
                      />
                    </div>

                    <div className="inquiry-field">
                      <label htmlFor={`${uid}-email`}>
                        {t.formEmail} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id={`${uid}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={update('email')}
                        onBlur={blur('email')}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? `${uid}-email-error` : undefined}
                      />
                      {errors.email && (
                        <p className="inquiry-error" id={`${uid}-email-error`}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <button className="inquiry-submit" type="submit" disabled={status === 'sending'}>
                      {status === 'sending' ? t.formSending : t.formSubmit}
                    </button>
                    <p className="inquiry-note">{t.formLocalNote}</p>
                  </form>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
