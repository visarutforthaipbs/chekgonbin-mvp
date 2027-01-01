"use client";

import Link from "next/link";
import { trackEvent } from "@/utils/analytics";

/** A link that counts its own taps. Use from server components; never put a phone number or a name of a person in params. */
export default function TrackedLink({ href, event, params, children, ...rest }) {
  const onClick = () => trackEvent(event, params);
  return href.startsWith("/") ? (
    <Link href={href} onClick={onClick} {...rest}>{children}</Link>
  ) : (
    <a href={href} onClick={onClick} {...rest}>{children}</a>
  );
}
