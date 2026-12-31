import type { Metadata } from "next";
import "../order/portal.css";

export const metadata: Metadata = {
  title: "Anaxa ops",
  robots: { index: false, follow: false },
};

export default function OpsLayout({ children }: { children: React.ReactNode }) {
  return <div className="portal-shell">{children}</div>;
}
