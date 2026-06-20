import { createClient } from '@base44/sdk';

export const base44 = createClient({
  appId: process.env.NEXT_PUBLIC_BASE44_APP_ID || "",
  headers: {
    "api_key": process.env.NEXT_PUBLIC_BASE44_API_KEY || ""
  }
});
