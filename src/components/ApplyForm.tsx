"use client";

import { FormEvent, useState } from "react";

const MAX_BYTES = 10 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function ApplyForm() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  function takeFile(next: File | null) {
    if (!next) {
      setFile(null);
      return;
    }
    const okType = /\.(pdf|docx?)$/i.test(next.name);
    if (!okType) {
      setMessage("Upload a PDF, DOC, or DOCX resume.");
      setStatus("error");
      return;
    }
    if (next.size > MAX_BYTES) {
      setMessage("Resume must be 10 MB or smaller.");
      setStatus("error");
      return;
    }
    setFile(next);
    setStatus("idle");
    setMessage("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!file) {
      setStatus("error");
      setMessage("Please attach a PDF, DOC, or DOCX resume.");
      return;
    }
    data.set("resume", file);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/apply/", {
        method: "POST",
        body: data,
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error || "We could not send the application. Call the store or try again.");
        return;
      }
      setStatus("sent");
      setMessage("Application received. We will follow up if there is a fit.");
      form.reset();
      setFile(null);
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or call the store.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="block">
        <span className="kicker">Full Name</span>
        <input required name="fullName" className="mt-2 w-full border border-hairline bg-charcoal px-4 py-3 text-bone outline-none focus:border-bone" />
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="kicker">Email</span>
          <input required type="email" name="email" className="mt-2 w-full border border-hairline bg-charcoal px-4 py-3 text-bone outline-none focus:border-bone" />
        </label>
        <label className="block">
          <span className="kicker">Phone</span>
          <input required name="phone" className="mt-2 w-full border border-hairline bg-charcoal px-4 py-3 text-bone outline-none focus:border-bone" />
        </label>
      </div>
      <fieldset>
        <legend className="kicker">Availability</legend>
        <div className="mt-3 grid gap-2 text-base leading-[26px] sm:grid-cols-3">
          {["Full-Time", "Part-Time", "Either"].map((option) => (
            <label
              key={option}
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 border border-hairline px-3"
            >
              <input required type="radio" name="availability" value={option} className="h-4 w-4" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="kicker">Social / LinkedIn Profile (optional)</span>
        <input
          name="social"
          maxLength={300}
          className="mt-2 w-full border border-hairline bg-charcoal px-4 py-3 text-bone outline-none focus:border-bone"
        />
      </label>
      <label className="block">
        <span className="kicker">Optional Note</span>
        <textarea name="note" rows={4} className="mt-2 w-full border border-hairline bg-charcoal px-4 py-3 text-bone outline-none focus:border-bone" />
      </label>
      <div>
        <span className="kicker">Resume Upload</span>
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragOver(false);
            takeFile(event.dataTransfer.files[0] ?? null);
          }}
          className={`mt-2 flex min-h-36 cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-8 text-center ${
            dragOver ? "border-crimson bg-charcoal" : "border-hairline bg-charcoal/60"
          }`}
        >
          <input
            type="file"
            name="resume"
            accept={ACCEPT}
            className="sr-only"
            onChange={(event) => takeFile(event.target.files?.[0] ?? null)}
          />
          <span className="font-display text-2xl">Drop a PDF, DOC, or DOCX</span>
          <span className="mt-2 text-base leading-[26px] text-[#c5c9ce]">Up to 10 MB {file ? `· ${file.name}` : ""}</span>
        </label>
      </div>
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Submit Application"}
      </button>
      {message ? (
        <p className={`text-base leading-[26px] ${status === "error" ? "text-crimson" : "text-bone"}`}>{message}</p>
      ) : null}
    </form>
  );
}
