'use client';

import Image from 'next/image';
import Link from '@/components/link';
import { FormEvent, useState } from 'react';
import { SuccessDialog } from '@/components/success-dialog';
import { ToolsVideoSection } from '@/components/tools-video-section';
import { InquiryCodeField } from '@/components/inquiry-code-field';
import { TurnstileField } from '@/components/turnstile-field';
import {
  SAMPLE_BOX,
  TOOLS_INTRO,
  TOOL_GENERATOR,
  type ToolsResourceCard,
  type ToolsVideoItem,
} from '@/lib/tools-static';
import { clearNativeValidity, englishNativeInvalid } from '@/lib/native-validity';
import { submitToolsMessage } from '@/lib/submit-message';
import { useCommunityFormPrefill } from '@/lib/use-community-form-prefill';
import { useInquiryAuth } from '@/lib/use-inquiry-code';

export function ToolsContent({
  resources,
  videoHeading,
  videos,
}: {
  resources: ToolsResourceCard[];
  videoHeading: string;
  videos: ToolsVideoItem[];
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [turnstileReveal, setTurnstileReveal] = useState(0);
  const [code, setCode] = useState('');
  const { name, setName, email, setEmail, resetToUser } =
    useCommunityFormPrefill();
  const { isLoggedIn } = useInquiryAuth();
  const needsTurnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    if (needsTurnstile && !turnstileToken) {
      setTurnstileReveal((n) => n + 1);
      setError('Please complete the security check.');
      return;
    }
    if (!isLoggedIn && code.trim().length !== 6) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const result = await submitToolsMessage({
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      message: String(data.get('message') || ''),
      turnstileToken,
      ...(isLoggedIn ? {} : { code: code.trim() }),
    });
    setSubmitting(false);
    setCode('');
    if (!result.ok) {
      setTurnstileToken('');
      setTurnstileReset((n) => n + 1);
      setError(result.message);
      return;
    }
    setTurnstileToken('');
    setSent(true);
    form.reset();
    resetToUser();
  };

  const onSuccessClose = () => {
    setSent(false);
    setTurnstileReset((n) => n + 1);
  };

  return (
    <>
      <section className="tools-intro container">
        <p>{TOOLS_INTRO}</p>
      </section>

      <section className="container tools-resources">
        <div className="tools-resource-grid">
          {resources.map((item) =>
            item.href.startsWith('/') && !item.href.includes('#') ? (
              <Link
                key={item.id}
                id={item.id}
                href={item.href}
                className="tools-resource-card"
              >
                <span className="tools-resource-icon">
                  <Image src={item.icon} alt={item.title} width={120} height={120} />
                </span>
                <strong>{item.title}</strong>
              </Link>
            ) : (
              <a
                key={item.id}
                id={item.id}
                href={item.href}
                className="tools-resource-card"
              >
                <span className="tools-resource-icon">
                  <Image src={item.icon} alt={item.title} width={120} height={120} />
                </span>
                <strong>{item.title}</strong>
              </a>
            ),
          )}
        </div>

        <Link href={TOOL_GENERATOR.href} id="templates" className="tools-generator">
          <span className="tools-generator-icon">
            <Image
              src={TOOL_GENERATOR.icon}
              alt={TOOL_GENERATOR.title}
              width={220}
              height={160}
            />
          </span>
          <span className="tools-generator-label">
            {TOOL_GENERATOR.title}
            <span className="tools-generator-arrow" aria-hidden="true" />
          </span>
        </Link>
      </section>

      <ToolsVideoSection heading={videoHeading} videos={videos} />

      <section className="container tools-sample">
        <div className="tools-sample-copy">
          <h2>{SAMPLE_BOX.title}</h2>
          <p>{SAMPLE_BOX.desc}</p>
        </div>
        <div className="tools-sample-media">
          <Image
            src={SAMPLE_BOX.image}
            alt="LIJIA basic sample box"
            width={279}
            height={223}
            className="tools-sample-img"
          />
        </div>
      </section>

      <section className="tools-cta">
        <div className="container tools-cta-inner">
          <h2 className="tools-cta-title">
            You must be quite familiar with us by now. <br /> Let&apos;s start
            working on the project.
          </h2>
          <form className="tools-cta-form" onSubmit={onSubmit}>
            <div className="tools-cta-fields">
              <label className="tools-cta-field tools-cta-name">
                <span>Your Name*</span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    clearNativeValidity(e);
                    setName(e.target.value);
                  }}
                  onInvalid={englishNativeInvalid}
                />
              </label>
              <label className="tools-cta-field tools-cta-email">
                <span>Your Email*</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    clearNativeValidity(e);
                    setEmail(e.target.value);
                  }}
                  onInvalid={englishNativeInvalid}
                />
              </label>
              {!isLoggedIn ? (
                <InquiryCodeField
                  className="tools-cta-field tools-cta-code"
                  email={email}
                  code={code}
                  onCodeChange={setCode}
                />
              ) : null}
              <label className="tools-cta-field tools-cta-message">
                <span>Your Message</span>
                <textarea name="message" rows={3} />
              </label>
              {!sent ? (
                <TurnstileField
                  className="turnstile-field tools-cta-turnstile"
                  onToken={setTurnstileToken}
                  resetSignal={turnstileReset}
                  revealSignal={turnstileReveal}
                />
              ) : null}
            </div>
            <button
              type="submit"
              className="btn btn-light tools-cta-submit"
              disabled={submitting}
            >
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
            {error ? <p className="tools-cta-error">{error}</p> : null}
          </form>
        </div>
      </section>
      <SuccessDialog open={sent} onClose={onSuccessClose} />
    </>
  );
}
