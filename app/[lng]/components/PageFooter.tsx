"use client";

import { Link } from "@heroui/react";
import { useT } from "@/app/i18n/client";

export function PageFooter() {
  const { t } = useT();

  return (
    <footer className="mt-16 text-center">
      <Link
        href="https://en.wikipedia.org/wiki/Base64"
        target="_blank"
        rel="noopener noreferrer"
        color="primary"
        className="text-sm transition-colors hover:underline"
      >
        {t("pageFooter.link")}
      </Link>
    </footer>
  );
}
