import Link from "next/link";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link className="footer-brand" href="/">
          <Logo tone="dark" />
        </Link>
        <p>
          <strong>Anaxa</strong> — Registered business name of A.C.N. 699 029 591 PTY LTD
        </p>
        <p>ABN 32 699 029 591 · ACN 699 029 591 · Perth, WA 6149</p>
        <p>
          <a href="https://anaxabids.com.au">anaxabids.com.au</a> ·{" "}
          <a href="mailto:hello@anaxabids.com.au">hello@anaxabids.com.au</a>
        </p>
      </div>
    </footer>
  );
}
