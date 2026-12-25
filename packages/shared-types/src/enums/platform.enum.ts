/**
 * @file packages/shared-types/src/enums/platform.enum.ts
 * @description Canonical enums for dynamic platform configuration, system prompts, and scopes.
 * @module @vital-ai/shared-types
 */

import { APP_ID } from "../app.constants";

export enum ConfigNamespace {
  BRANDING = "branding",
  HYPERTROPHY = "hypertrophy",
  NUTRITION = "nutrition",
  SUGGESTIONS = "suggestions",
  EXECUTION = "execution",
}

export enum PlatformScope {
  PLATFORM = "platform",
  USER = "user",
}

export enum SystemPromptSlug {
  SAFETY_GUIDELINES = "safety-guidelines",
  REACT_FORMAT = "react-format",
  SUPERVISOR_TRIAGE = "supervisor-triage",
}

export const VitalStorageKey = {
  THEME: `${APP_ID}-theme`,
  STORE: APP_ID,
} as const;

export type VitalStorageKey = (typeof VitalStorageKey)[keyof typeof VitalStorageKey];

export enum AppRoutePath {
  HOME = "/",
  PLAN = "/plan",
  ANALYTICS = "/analytics",
  ADVISOR = "/advisor",
  PROFILE = "/profile",
}
