"use client";

import * as React from "react";
import { toast } from "react-hot-toast";

type FormState = {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  office: string;
  sponsorship: string;
  status: string;
  resumeName: string;
};

type FormKey = keyof FormState;

const inputBase =
  "h-11 w-full rounded-[6px] border border-[#E5E5E5] bg-white px-3 text-[14px] text-[#111111] placeholder:text-[#777777] focus:border-black focus:outline-none";

const labelBase = "mb-1.5 block text-[14px] font-medium text-[#111111]";

const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

export default function ApplyForm() {
  const fileRef = React.useRef<HTMLInputElement | null>(null);
  const [resumeFile, setResumeFile] = React.useState<File | null>(null);
  const [resumeError, setResumeError] = React.useState<string | null>(null);
  const [uploadedResumeFilename, setUploadedResumeFilename] = React.useState<string | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [form, setForm] = React.useState<FormState>({
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    office: "",
    sponsorship: "",
    status: "",
    resumeName: "",
  });

  function set(key: FormKey, value: FormState[FormKey]) {
    setForm((prev) => {
      const next: FormState = {
        name: prev.name,
        email: prev.email,
        phone: prev.phone,
        location: prev.location,
        linkedin: prev.linkedin,
        office: prev.office,
        sponsorship: prev.sponsorship,
        status: prev.status,
        resumeName: prev.resumeName,
      };
      next[key] = value;
      return next;
    });
  }

  const onPickResume = () => {
    setResumeError(null);
    fileRef.current?.click();
  };

  const onResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      set("resumeName", "");
      setUploadedResumeFilename(null);
      setResumeError(null);
      return;
    }
    const ext = "." + (file.name.split(".").pop() ?? "").toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setResumeFile(null);
      set("resumeName", "");
      setUploadedResumeFilename(null);
      setResumeError(`Invalid file type. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`);
      e.target.value = "";
      return;
    }
    if (file.size > MAX_RESUME_SIZE_BYTES) {
      setResumeFile(null);
      set("resumeName", "");
      setUploadedResumeFilename(null);
      setResumeError("File must be 10MB or less");
      e.target.value = "";
      return;
    }
    setResumeFile(file);
    set("resumeName", file.name);
    setResumeError(null);
    setUploadedResumeFilename(null);
  };

  async function uploadResume(file: File): Promise<string | null> {
    const backendUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").trim();
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${backendUrl}/applicant/upload-resume-or-cv`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const detail = data?.detail;
      const message =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail) && detail[0]?.msg
            ? detail[0].msg
            : detail?.message ?? `Upload failed (${res.status})`;
      toast.error(message);
      return null;
    }
    const data = (await res.json()) as { filename?: string };
    if (typeof data?.filename !== "string") {
      toast.error("Invalid response: missing filename");
      return null;
    }
    setUploadedResumeFilename(data.filename);
    return data.filename;
  }

  async function submitApplicationInfo(
    formData: FormState,
    storedResumeFilename: string
  ): Promise<boolean> {
    const backendUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").trim();
    const res = await fetch(`${backendUrl}/applicant/upload-job-application-info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        linkedin: formData.linkedin,
        office: formData.office,
        sponsorship: formData.sponsorship,
        status: formData.status,
        resumeName: storedResumeFilename,
      }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const detail = data?.detail;
      const message =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail) && detail[0]?.msg
            ? detail[0].msg
            : detail?.message ?? `Submission failed (${res.status})`;
      toast.error(message);
      return false;
    }
    return true;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!resumeFile) {
      const message = "Please attach a resume/CV.";
      setResumeError(message);
      toast.error(message);
      return;
    }
    setUploading(true);
    const filename = await uploadResume(resumeFile);
    if (filename === null) {
      setUploading(false);
      return;
    }
    const submitted = await submitApplicationInfo(form, filename);
    setUploading(false);
    if (!submitted) return;
    toast.success("Application submitted successfully.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className={labelBase} htmlFor="name">
          Name <span className="text-[#777777]">(required)</span>
        </label>
        <input
          id="name"
          className={inputBase}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          autoComplete="name"
          required
        />
      </div>

      <div>
        <label className={labelBase} htmlFor="email">
          Email address <span className="text-[#777777]">(required)</span>
        </label>
        <input
          id="email"
          type="email"
          className={inputBase}
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <div>
        <label className={labelBase} htmlFor="phone">
          Phone number <span className="text-[#777777]">(required)</span>
        </label>
        <input
          id="phone"
          type="tel"
          className={inputBase}
          value={form.phone}
          onChange={(e) => set("phone", e.target.value)}
          autoComplete="tel"
          required
        />
      </div>

      <div>
        <label className={labelBase} htmlFor="location">
          Location <span className="text-[#777777]">(required)</span>
        </label>
        <input
          id="location"
          className={inputBase}
          value={form.location}
          onChange={(e) => set("location", e.target.value)}
          placeholder="City, state, etc."
          required
        />
      </div>

      <div>
        <label className={labelBase} htmlFor="linkedin">
          LinkedIn profile <span className="text-[#777777]">(required)</span>
        </label>
        <input
          id="linkedin"
          className={inputBase}
          value={form.linkedin}
          onChange={(e) => set("linkedin", e.target.value)}
          placeholder="https://linkedin.com/in/..."
          inputMode="url"
          required
        />
      </div>

      <div>
        <label className={labelBase} htmlFor="resume">
          Resume <span className="text-[#777777]">(required)</span>
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPickResume}
            className="inline-flex h-11 items-center rounded-[6px] border border-black bg-white px-4 text-[14px] font-medium text-black hover:bg-black/4"
          >
            Attach resume/CV
          </button>
          <span className="text-[14px] text-[#777777]">
            {resumeFile ? resumeFile.name : "No file selected"}
          </span>
        </div>
        {resumeError && (
          <p className="mt-1.5 text-[14px] text-red-600">{resumeError}</p>
        )}
        <input
          id="resume"
          ref={fileRef}
          type="file"
          className="hidden"
          accept=".pdf,.doc,.docx"
          onChange={onResumeChange}
        />
      </div>

      <div>
        <label className={labelBase} htmlFor="office">
          Are you available to work in one of our offices?{" "}
          <span className="text-[#777777]">(required)</span>
        </label>
        <select
          id="office"
          className={`${inputBase} pr-9`}
          value={form.office}
          onChange={(e) => set("office", e.target.value)}
          required
        >
          <option value="" disabled>
            select
          </option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

      <div>
        <label className={labelBase} htmlFor="sponsorship">
          Will you now or in the future need sponsorship?{" "}
          <span className="text-[#777777]">(required)</span>
        </label>
        <select
          id="sponsorship"
          className={`${inputBase} pr-9`}
          value={form.sponsorship}
          onChange={(e) => set("sponsorship", e.target.value)}
          required
        >
          <option value="" disabled>
            select
          </option>
          <option value="no">No</option>
          <option value="yes">Yes</option>
          <option value="unsure">Unsure</option>
        </select>
      </div>

      <div>
        <label className={labelBase} htmlFor="status">
          If yes or unsure, what status are you on right now?{" "}
          {(form.sponsorship === "yes" || form.sponsorship === "unsure") && (
            <span className="text-[#777777]">(required)</span>
          )}
        </label>
        <input
          id="status"
          className={inputBase}
          value={form.status}
          onChange={(e) => set("status", e.target.value)}
          required={form.sponsorship === "yes" || form.sponsorship === "unsure"}
        />
      </div>

      <button
        type="submit"
        disabled={uploading}
        className="mt-6 inline-flex w-full items-center justify-center rounded-[6px] bg-black px-4 py-3 text-[14px] font-medium text-white hover:bg-[#222222] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {uploading ? "Uploading resume…" : "Submit application"}
      </button>
    </form>
  );
}

