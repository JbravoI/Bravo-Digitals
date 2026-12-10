"use client";

import { FormEvent, useState } from "react";

const endpoint = process.env.NEXT_PUBLIC_SPEAKER_API_URL;

export default function SpeakerApplicationForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    if (!endpoint) {
      setStatus("Speaker applications are being configured. Please check back shortly.");
      return;
    }
    setSending(true);
    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error ?? "Your application could not be sent.");
      event.currentTarget.reset();
      setStatus(data.duplicate ? data.message : "Thanks — your speaker application has been received.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Your application could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="mt-10 grid gap-6" onSubmit={submit}>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="grid gap-2 font-bold text-[#10233f]">Name<input required name="name" minLength={2} maxLength={100} className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
        <label className="grid gap-2 font-bold text-[#10233f]">Email<input required name="email" type="email" maxLength={254} className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
        <label className="grid gap-2 font-bold text-[#10233f]">Role and company<input required name="roleCompany" minLength={2} maxLength={160} placeholder="e.g. Platform Engineer, Example Co." className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
        <label className="grid gap-2 font-bold text-[#10233f]">Location and time zone<input required name="locationTimeZone" minLength={2} maxLength={120} placeholder="e.g. Lagos, WAT (UTC+1)" className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      </div>
      <label className="grid gap-2 font-bold text-[#10233f]">Short bio<textarea required name="bio" minLength={30} maxLength={1500} rows={4} className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      <label className="grid gap-2 font-bold text-[#10233f]">LinkedIn, website, or profile URL <span className="font-normal text-slate-500">(optional)</span><input name="profileUrl" type="url" maxLength={500} placeholder="https://" className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      <label className="grid gap-2 font-bold text-[#10233f]">Proposed episode or talk title<input required name="topicTitle" minLength={5} maxLength={180} className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      <label className="grid gap-2 font-bold text-[#10233f]">What is the story you want to share?<textarea required name="talkSummary" minLength={50} maxLength={3000} rows={6} className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      <label className="grid gap-2 font-bold text-[#10233f]">Relevant recordings, articles, or projects <span className="font-normal text-slate-500">(optional)</span><textarea name="experienceLinks" maxLength={1200} rows={3} className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      <label className="grid gap-2 font-bold text-[#10233f]">Availability<input required name="availability" minLength={5} maxLength={500} placeholder="Your preferred recording days and times" className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#126f83] focus:ring-2 focus:ring-[#35d4c5]" /></label>
      <p className="hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="flex items-start gap-3 leading-6 text-slate-700"><input required name="consentToContact" value="true" type="checkbox" className="mt-1 h-4 w-4 accent-[#126f83]" />I consent to Bravo Digitals and Ewuji John contacting me about this speaker application.</label>
      <button className="w-fit rounded-full bg-[#10233f] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#126f83] disabled:cursor-not-allowed disabled:opacity-60" disabled={sending}>{sending ? "Submitting application…" : "Submit speaker application"}</button>
      <p aria-live="polite" className="min-h-6 font-bold text-[#126f83]">{status}</p>
    </form>
  );
}
