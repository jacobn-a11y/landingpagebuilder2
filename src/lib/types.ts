export interface Site {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  files: UploadedFile[];
  seo: SeoSettings;
  forms: DetectedForm[];
  formRoutes: FormRoute[];
}

export interface UploadedFile {
  id: string;
  originalName: string;
  storedPath: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

export interface SeoSettings {
  pageTitle: string;
  canonicalUrl: string;
  keywords: string;
  metaDescription: string;
  faviconPath: string | null;
  schemaMarkup: string;
}

export interface DetectedForm {
  id: string;
  sourceFile: string;
  formIndex: number;
  action: string | null;
  method: string;
  fields: FormField[];
}

export interface FormField {
  name: string;
  type: string;
  label: string | null;
  required: boolean;
  options?: string[]; // for select/radio
  placeholder?: string;
}

export interface FormRoute {
  formId: string;
  destination: FormDestination;
}

export type FormDestination =
  | { type: "webhook"; url: string; method: "POST" | "GET" }
  | { type: "email"; address: string }
  | { type: "store"; description: string };
