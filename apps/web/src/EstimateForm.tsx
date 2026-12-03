import { useState, type SubmitEvent } from 'react';
import { siteApi } from './api';

export function EstimateForm({ idPrefix, submitLabel = 'Submit' }: { idPrefix: string; submitLabel?: string }) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = String(fields.get('email') ?? '');
    const message = String(fields.get('message') ?? '');
    setStatus('');
    setPending(true);
    try {
      const result = await siteApi.sendContact({ email, message });
      if (result === 'sent') {
        form.reset();
        setStatus('Thanks, one of our tech experts will reach out to you soon.');
      } else {
        const subject = encodeURIComponent('Kaz Software project inquiry');
        const body = encodeURIComponent(`Email: ${email}\n\n${message}`);
        setStatus('Your email app will open a draft for you to review and send.');
        window.location.href = `${form.action}?subject=${subject}&body=${body}`;
      }
    } catch {
      setStatus('Your message could not be sent. Please try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="estimate-form" action="mailto:info@kaz.com.bd" method="post" encType="text/plain" onSubmit={submit}>
      <label htmlFor={`${idPrefix}-email`}>Email</label>
      <input id={`${idPrefix}-email`} name="email" type="email" required autoComplete="email" />
      <label htmlFor={`${idPrefix}-message`}>Message</label>
      <textarea id={`${idPrefix}-message`} name="message" rows={4} />
      <button className="button" type="submit" disabled={pending}>
        {pending ? 'Sending…' : submitLabel} <span className="link-arrow" aria-hidden="true">↗</span>
      </button>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
