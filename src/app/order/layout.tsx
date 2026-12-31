import type { Metadata } from "next";
import "./portal.css";

export const metadata: Metadata = {
  title: "Anaxa order portal",
  robots: { index: false, follow: false },
};

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return <div className="portal-shell">{children}</div>;
}
