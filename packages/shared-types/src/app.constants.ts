/**
 * @file packages/shared-types/src/app.constants.ts
 * @description Canonical Vital-AI application identity.
 * @module @vital-ai/shared-types
 */

import rootPkg from "../../../package.json";

/** Canonical application ID sourced from the repository root package name. */
export const APP_ID = rootPkg.name;
