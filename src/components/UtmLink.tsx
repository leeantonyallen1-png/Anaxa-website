"use client";

import Link from "next/link";
import { useEffect, useState, type ComponentProps } from "react";
import { withPreservedQuery } from "@/lib/utm";

type UtmLinkProps = ComponentProps<typeof Link>;

export function UtmLink({ href, ...props }: UtmLinkProps) {
  const raw = typeof href === "string" ? href : href.pathname ?? "/";
  const [resolved, setResolved] = useState(raw);

  useEffect(() => {
    setResolved(withPreservedQuery(raw));
  }, [raw]);

  return <Link href={resolved} {...props} />;
}
