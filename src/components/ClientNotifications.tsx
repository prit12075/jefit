"use client";

import dynamic from "next/dynamic";

const NotificationManager = dynamic(() => import("@/components/NotificationManager"), { ssr: false });

export default function ClientNotifications() {
  return <NotificationManager />;
}
