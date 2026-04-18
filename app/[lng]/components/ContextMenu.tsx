"use client";

import { Button } from "@heroui/react";
import { Copy, ImageIcon as Image } from "lucide-react";
import { useT } from "@/app/i18n/client";

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onCopyImage: () => void;
  onCopyBase64: () => void;
  onCopyDataUri: () => void;
}

export function ContextMenu({
  x,
  y,
  onClose,
  onCopyImage,
  onCopyBase64,
  onCopyDataUri,
}: ContextMenuProps) {
  const { t } = useT();

  return (
    <div
      role="menu"
      className="fixed z-50 min-w-48 rounded-lg border border-default-200 bg-content1 p-1 shadow-lg dark:border-default-100"
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Button
        size="sm"
        variant="light"
        className="w-full justify-start gap-2"
        startContent={<Image size={16} />}
        onPress={() => {
          onCopyImage();
          onClose();
        }}
      >
        {t("imageViewer.copiedImage")}
      </Button>
      <Button
        size="sm"
        variant="light"
        className="w-full justify-start gap-2"
        startContent={<Copy size={16} />}
        onPress={() => {
          onCopyBase64();
          onClose();
        }}
      >
        {t("imageViewer.copiedBase64")}
      </Button>
      <Button
        size="sm"
        variant="light"
        className="w-full justify-start gap-2"
        startContent={<Copy size={16} />}
        onPress={() => {
          onCopyDataUri();
          onClose();
        }}
      >
        {t("imageViewer.copiedDataUri")}
      </Button>
    </div>
  );
}
