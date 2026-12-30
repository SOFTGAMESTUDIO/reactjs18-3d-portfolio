export type TFormProvider = "preview" | "emailjs" | "formspree" | "webhook";

const rawEnv = import.meta.env;

function readString(value: string | undefined, fallback = ""): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

function readBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value.trim() === "") return fallback;
  return value.trim().toLowerCase() !== "false";
}

function readPositiveInt(value: string | undefined, fallback: number): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function readProvider(value: string | undefined): TFormProvider {
  const normalized = value?.trim().toLowerCase();
  if (
    normalized === "emailjs" ||
    normalized === "formspree" ||
    normalized === "webhook" ||
    normalized === "preview"
  ) {
    return normalized;
  }
  return "preview";
}

/**
 * Single typed reader for all VITE_* environment variables.
 * Updating `.env` configures every page and section automatically.
 */
export const siteEnv = {
  site: {
    title: readString(
      rawEnv.VITE_SITE_TITLE,
      "Chirag Dua — Operations & People Management"
    ),
    description: readString(
      rawEnv.VITE_SITE_DESCRIPTION,
      "Operations & People Management Professional. Team Management, Business Operations, Quality Assurance, Customer Experience, and Client Relationship Management."
    ),
    brandName: readString(rawEnv.VITE_BRAND_NAME, "Chirag Dua"),
    fullName: readString(rawEnv.VITE_FULL_NAME, "Chirag Dua"),
    role: readString(
      rawEnv.VITE_ROLE,
      "Operations & People Management Professional"
    ),
    tagline: readString(
      rawEnv.VITE_TAGLINE,
      "Leading People. Improving Processes. Delivering Performance."
    ),
    currentCompany: readString(rawEnv.VITE_CURRENT_COMPANY, "Alorica"),
    location: readString(rawEnv.VITE_LOCATION),
  },
  links: {
    email: readString(rawEnv.VITE_CONTACT_EMAIL),
    phone: readString(rawEnv.VITE_CONTACT_PHONE),
    linkedin: readString(rawEnv.VITE_LINKEDIN_URL),
    resume: readString(rawEnv.VITE_RESUME_URL),
    profileImage: readString(rawEnv.VITE_PROFILE_IMAGE_URL),
    heroImage: readString(rawEnv.VITE_HERO_IMAGE_URL),
  },
  sections: {
    hero3d: readBoolean(rawEnv.VITE_SHOW_HERO_3D, true),
    about: readBoolean(rawEnv.VITE_SHOW_ABOUT, true),
    experience: readBoolean(rawEnv.VITE_SHOW_EXPERIENCE, true),
    skills: readBoolean(rawEnv.VITE_SHOW_SKILLS, true),
    expertise: readBoolean(rawEnv.VITE_SHOW_EXPERTISE, true),
    leadership: readBoolean(rawEnv.VITE_SHOW_LEADERSHIP, true),
    contact: readBoolean(rawEnv.VITE_SHOW_CONTACT, true),
  },
  forms: {
    provider: readProvider(rawEnv.VITE_FORM_PROVIDER),
    endpoint: readString(rawEnv.VITE_FORM_ENDPOINT),
    emailjs: {
      serviceId: readString(rawEnv.VITE_EMAILJS_SERVICE_ID),
      templateId: readString(rawEnv.VITE_EMAILJS_TEMPLATE_ID),
      publicKey: readString(rawEnv.VITE_EMAILJS_PUBLIC_KEY),
    },
    defaultTopic: readString(
      rawEnv.VITE_FORM_DEFAULT_TOPIC,
      "Leadership Discussions"
    ),
    maxMessageLength: readPositiveInt(rawEnv.VITE_FORM_MAX_MESSAGE_LENGTH, 1500),
    successMessage: readString(
      rawEnv.VITE_FORM_SUCCESS_MESSAGE,
      "Thank you for reaching out. Your message has been received."
    ),
  },
} as const;
