/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_TITLE?: string;
  readonly VITE_SITE_DESCRIPTION?: string;
  readonly VITE_BRAND_NAME?: string;
  readonly VITE_FULL_NAME?: string;
  readonly VITE_ROLE?: string;
  readonly VITE_TAGLINE?: string;
  readonly VITE_CURRENT_COMPANY?: string;
  readonly VITE_LOCATION?: string;

  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_CONTACT_PHONE?: string;
  readonly VITE_LINKEDIN_URL?: string;
  readonly VITE_RESUME_URL?: string;
  readonly VITE_PROFILE_IMAGE_URL?: string;
  readonly VITE_HERO_IMAGE_URL?: string;

  readonly VITE_SHOW_HERO_3D?: string;
  readonly VITE_SHOW_ABOUT?: string;
  readonly VITE_SHOW_EXPERIENCE?: string;
  readonly VITE_SHOW_SKILLS?: string;
  readonly VITE_SHOW_EXPERTISE?: string;
  readonly VITE_SHOW_LEADERSHIP?: string;
  readonly VITE_SHOW_CONTACT?: string;

  readonly VITE_FORM_PROVIDER?: string;
  readonly VITE_FORM_ENDPOINT?: string;
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
  readonly VITE_FORM_DEFAULT_TOPIC?: string;
  readonly VITE_FORM_MAX_MESSAGE_LENGTH?: string;
  readonly VITE_FORM_SUCCESS_MESSAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
