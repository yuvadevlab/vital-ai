/**
 * @file apps/web/src/app/api/v1/health/route.ts
 * @description Health probe route handler for VitalAI Web frontend.
 * @module @vital-ai/web/api/v1/health
 */

import { NextResponse } from "next/server";
import { APP_ID } from "@vital-ai/shared-types";

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: "ok",
    service: `${APP_ID}-web`,
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}
