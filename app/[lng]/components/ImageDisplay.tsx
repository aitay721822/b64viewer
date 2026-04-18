"use client";

import { Image } from "@heroui/react";
import { useState } from "react";
import { ContextMenu } from "./ContextMenu";
import { getFileSize, getMimeType } from "@/lib/base64";

interface ImageDisplayProps {
  base64: string;
  onCopyImage: () => void;
  onCopyBase64: () => void;
  onCopyDataUri: () => void;
}

export function ImageDisplay({
  base64,
  onCopyImage,
  onCopyBase64,
  onCopyDataUri,
}: ImageDisplayProps) {
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    visible: boolean;
  }>({ x: 0, y: 0, visible: false });

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      visible: true,
    });
  };

  const handleCloseContextMenu = () => {
    setContextMenu((prev) => ({ ...prev, visible: false }));
  };

  const mimeType = getMimeType(base64);
  const fileSize = getFileSize(base64);

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          aria-label="Image with context menu"
          className="relative inline-block cursor-pointer border-none bg-transparent p-0"
          onContextMenu={handleContextMenu}
        >
          <Image
            src={base64.startsWith("data:") ? base64 : `data:${mimeType};base64,${base64}`}
            alt="Base64 Image"
            className="max-h-[600px] rounded-lg object-contain"
            isBlurred
          />
        </button>

        <div className="flex gap-4 text-sm text-default-500">
          <span>Format: {mimeType.split("/")[1].toUpperCase()}</span>
          <span>Size: {fileSize}</span>
        </div>
      </div>

      {contextMenu.visible && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-transparent"
            onClick={handleCloseContextMenu}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                handleCloseContextMenu();
              }
            }}
            aria-label="Close context menu"
          />
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            onClose={handleCloseContextMenu}
            onCopyImage={onCopyImage}
            onCopyBase64={onCopyBase64}
            onCopyDataUri={onCopyDataUri}
          />
        </>
      )}
    </>
  );
}
