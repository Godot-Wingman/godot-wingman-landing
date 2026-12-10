"use client";
/**
 * The contact address, put together in the browser so it is not in the page's HTML for
 * address-collecting bots. Without JavaScript the link points to the GitHub issues instead.
 */
import { useEffect, useState } from "react";
import { CONTACT_DOMAIN, CONTACT_NAME, ISSUES_URL } from "@/lib/content";

export function ContactLink({ className }: { className?: string }) {
  const [address, setAddress] = useState("");

  useEffect(() => {
    setAddress(`${CONTACT_NAME}@${CONTACT_DOMAIN}`);
  }, []);

  if (!address) {
    return (
      <a className={className} href={ISSUES_URL}>
        GitHub issues
      </a>
    );
  }
  return (
    <a className={className} href={`mailto:${address}`}>
      {address}
    </a>
  );
}
