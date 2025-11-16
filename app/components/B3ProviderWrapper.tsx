"use client";

import { B3Provider } from "@b3dotfun/sdk/global-account/react";

export function B3ProviderWrapper({ children }: { children: React.ReactNode }) {
  const partnerId = process.env.NEXT_PUBLIC_B3_PARTNER_ID;
  const environment = (process.env.NEXT_PUBLIC_B3_ENVIRONMENT || "production") as "production" | "development";

  if (!partnerId) {
    console.error("NEXT_PUBLIC_B3_PARTNER_ID is not set in environment variables");
    return <>{children}</>;
  }

  return (
    <B3Provider 
      environment={environment}
      partnerId={partnerId}
      theme="light"
      automaticallySetFirstEoa={true}
    >
      {children}
    </B3Provider>
  );
}
