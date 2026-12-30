import emailjs from "@emailjs/browser";
import { useCallback, useState } from "react";

import { siteEnv } from "./siteEnv";

/**
 * Single centralized form handler for the entire site.
 * All validation, sanitization, cooldown throttling, spam protection,
 * and submission routing are managed exclusively here.
 */

export type TFormId = "contact";

export type TFormStatus = "idle" | "submitting" | "success" | "error";

export type TFormFieldValue = string;

export type TFormValues = Record<string, TFormFieldValue>;

export type TFormErrors = Record<string, string>;

export type TFormResult = {
  ok: boolean;
  message: string;
};

type TFieldRule = {
  label: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  email?: boolean;
};

type TFormSchema = {
  defaultValues: TFormValues;
  fields: Record<string, TFieldRule>;
  successMessage: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUBMIT_COOLDOWN_MS = 30_000;
const REQUEST_TIMEOUT_MS = 10_000;
const COOLDOWN_STORAGE_KEY = "cd_form_last_submit";

let lastSubmitMemoryTs = 0;

export const FORM_TOPICS = [
  "Professional Networking",
  "Knowledge Sharing",
  "Leadership Discussions",
  "Growth & Innovation",
] as const;

export const FORM_REGISTRY: Record<TFormId, TFormSchema> = {
  contact: {
    defaultValues: {
      name: "",
      email: "",
      topic: siteEnv.forms.defaultTopic,
      message: "",
      website: "",
    },
    fields: {
      name: { label: "Name", required: true, minLength: 2, maxLength: 80 },
      email: { label: "Email", required: true, email: true, maxLength: 120 },
      topic: { label: "Topic", required: true, maxLength: 80 },
      message: {
        label: "Message",
        required: true,
        minLength: 10,
        maxLength: siteEnv.forms.maxMessageLength,
      },
    },
    successMessage: siteEnv.forms.successMessage,
  },
};

const GENERIC_ERROR_MESSAGE =
  "Unable to send your message right now. Please try again later.";

function sanitizeText(value: string): string {
  let cleaned = "";
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    const isAllowedWhitespace = code === 9 || code === 10 || code === 13;
    const isControl = code < 32 || code === 127;
    if (!isControl || isAllowedWhitespace) {
      cleaned += value[i];
    }
  }
  return cleaned.trim();
}

function getLastSubmitTimestamp(): number {
  try {
    const stored = window.sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
    const parsed = stored ? Number.parseInt(stored, 10) : 0;
    return Number.isFinite(parsed)
      ? Math.max(lastSubmitMemoryTs, parsed)
      : lastSubmitMemoryTs;
  } catch {
    return lastSubmitMemoryTs;
  }
}

function recordSubmitTimestamp(): void {
  const now = Date.now();
  lastSubmitMemoryTs = now;
  try {
    window.sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(now));
  } catch {
    // Ignore storage access errors in private browsing modes.
  }
}

function isSafeEndpoint(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (import.meta.env.PROD) {
      return parsed.protocol === "https:";
    }
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateField(
  formId: TFormId,
  field: string,
  value: string
): string {
  const rule = FORM_REGISTRY[formId].fields[field];
  if (!rule) return "";

  const cleaned = sanitizeText(value);

  if (rule.required && cleaned.length === 0) {
    return `${rule.label} is required`;
  }

  if (cleaned.length === 0) {
    return "";
  }

  if (rule.minLength && cleaned.length < rule.minLength) {
    return `${rule.label} must be at least ${rule.minLength} characters`;
  }

  if (rule.maxLength && cleaned.length > rule.maxLength) {
    return `${rule.label} must be ${rule.maxLength} characters or fewer`;
  }

  if (rule.email && !EMAIL_PATTERN.test(cleaned)) {
    return "Enter a valid email address";
  }

  return "";
}

export function validateForm(formId: TFormId, values: TFormValues): TFormErrors {
  const schema = FORM_REGISTRY[formId];
  const errors: TFormErrors = {};

  Object.keys(schema.fields).forEach((field) => {
    const error = validateField(formId, field, values[field] ?? "");
    if (error) errors[field] = error;
  });

  return errors;
}

export async function submitForm(
  formId: TFormId,
  rawValues: TFormValues
): Promise<TFormResult> {
  const schema = FORM_REGISTRY[formId];
  const provider = siteEnv.forms.provider;

  // Honeypot guard: silently discard automated bot submissions.
  if (sanitizeText(rawValues.website ?? "").length > 0) {
    return {
      ok: true,
      message: schema.successMessage,
    };
  }

  // Cooldown throttle against repeated rapid submissions.
  const elapsed = Date.now() - getLastSubmitTimestamp();
  if (elapsed < SUBMIT_COOLDOWN_MS) {
    const remainingSec = Math.ceil((SUBMIT_COOLDOWN_MS - elapsed) / 1000);
    return {
      ok: false,
      message: `Please wait ${remainingSec} seconds before sending another message.`,
    };
  }

  const sanitized: Record<string, string> = {};
  Object.keys(schema.fields).forEach((field) => {
    sanitized[field] = sanitizeText(rawValues[field] ?? "");
  });

  const payload = {
    formId,
    submittedAt: new Date().toISOString(),
    ...sanitized,
  };

  if (provider === "preview") {
    recordSubmitTimestamp();
    return {
      ok: true,
      message: schema.successMessage,
    };
  }

  if (provider === "emailjs") {
    const { serviceId, templateId, publicKey } = siteEnv.forms.emailjs;
    if (!serviceId || !templateId || !publicKey) {
      return {
        ok: false,
        message: GENERIC_ERROR_MESSAGE,
      };
    }

    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: sanitized.name,
        from_email: sanitized.email,
        topic: sanitized.topic,
        message: sanitized.message,
        to_name: siteEnv.site.fullName,
      },
      publicKey
    );

    recordSubmitTimestamp();
    return {
      ok: true,
      message: schema.successMessage,
    };
  }

  const endpoint = siteEnv.forms.endpoint;
  if (!endpoint || !isSafeEndpoint(endpoint)) {
    return {
      ok: false,
      message: GENERIC_ERROR_MESSAGE,
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "strict-origin-when-cross-origin",
    });

    if (!response.ok) {
      return {
        ok: false,
        message: GENERIC_ERROR_MESSAGE,
      };
    }

    recordSubmitTimestamp();
    return {
      ok: true,
      message: schema.successMessage,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function mergeValues(
  defaults: TFormValues,
  overrides?: Partial<TFormValues>
): TFormValues {
  const merged: TFormValues = { ...defaults };
  if (overrides) {
    Object.entries(overrides).forEach(([key, value]) => {
      if (value !== undefined) merged[key] = value;
    });
  }
  return merged;
}

export function useManagedForm(
  formId: TFormId,
  initialOverrides?: Partial<TFormValues>
) {
  const schema = FORM_REGISTRY[formId];

  const [values, setValues] = useState<TFormValues>(() =>
    mergeValues(schema.defaultValues, initialOverrides)
  );
  const [errors, setErrors] = useState<TFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<TFormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const reset = useCallback(() => {
    setValues(mergeValues(schema.defaultValues, initialOverrides));
    setErrors({});
    setTouched({});
    setStatus("idle");
    setFeedback("");
  }, [initialOverrides, schema.defaultValues]);

  const handleChange = useCallback(
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = event.target;
      setValues((prev) => ({ ...prev, [name]: value }));

      if (touched[name]) {
        setErrors((prev) => ({
          ...prev,
          [name]: validateField(formId, name, value),
        }));
      }

      if (status === "success" || status === "error") {
        setStatus("idle");
        setFeedback("");
      }
    },
    [formId, status, touched]
  );

  const handleBlur = useCallback(
    (
      event: React.FocusEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = event.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(formId, name, value),
      }));
    },
    [formId]
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validateForm(formId, values);
      if (Object.keys(nextErrors).length > 0) {
        const allTouched: Record<string, boolean> = {};
        Object.keys(schema.fields).forEach((field) => {
          allTouched[field] = true;
        });
        setTouched(allTouched);
        setErrors(nextErrors);
        setStatus("error");
        setFeedback("Please review the highlighted fields before sending.");
        return;
      }

      setStatus("submitting");
      setFeedback("");

      try {
        const result = await submitForm(formId, values);
        if (result.ok) {
          setValues(mergeValues(schema.defaultValues, initialOverrides));
          setErrors({});
          setTouched({});
          setStatus("success");
          setFeedback(result.message);
        } else {
          setStatus("error");
          setFeedback(result.message);
        }
      } catch {
        setStatus("error");
        setFeedback(GENERIC_ERROR_MESSAGE);
      }
    },
    [formId, initialOverrides, schema.defaultValues, schema.fields, values]
  );

  return {
    values,
    errors,
    touched,
    status,
    feedback,
    isSubmitting: status === "submitting",
    maxMessageLength: siteEnv.forms.maxMessageLength,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  };
}
