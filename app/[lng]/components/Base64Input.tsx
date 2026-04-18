"use client";

import { Button, Textarea } from "@heroui/react";
import { Clipboard, Trash2 } from "lucide-react";
import { useT } from "@/app/i18n/client";

interface Base64InputProps {
  value: string;
  onChange: (value: string) => void;
}

export function Base64Input({ value, onChange }: Base64InputProps) {
  const { t } = useT();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
    } catch (error) {
      console.error("Failed to paste from clipboard:", error);
    }
  };

  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="flex flex-col gap-4">
      <Textarea
        label={t("imageViewer.inputLabel")}
        placeholder={t("imageViewer.inputPlaceholder")}
        value={value}
        onValueChange={onChange}
        minRows={6}
        maxRows={12}
        classNames={{
          label: "text-small",
          input: "text-small",
          description: "text-small",
          errorMessage: "text-small",
        }}
      />

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="flat"
          startContent={<Clipboard size={16} />}
          onPress={handlePaste}
        >
          {t("imageViewer.pasteFromClipboard")}
        </Button>
        {value && (
          <Button
            size="sm"
            variant="flat"
            color="danger"
            startContent={<Trash2 size={16} />}
            onPress={handleClear}
          >
            {t("imageViewer.clear")}
          </Button>
        )}
      </div>
    </div>
  );
}
