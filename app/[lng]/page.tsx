"use client";

import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { useState } from "react";
import { extractBase64, isValidBase64Image, toDataUri } from "@/lib/base64";
import { useT } from "../i18n/client";
import { Base64Input } from "./components/Base64Input";
import { ImageDisplay } from "./components/ImageDisplay";
import { PageFooter } from "./components/PageFooter";
import { PageHeader } from "./components/PageHeader";

export default function Home() {
  const { t } = useT();
  const [base64Input, setBase64Input] = useState("");
  const [displayedImage, setDisplayedImage] = useState("");
  const [errorDialog, setErrorDialog] = useState<{
    isOpen: boolean;
    message: string;
  }>({ isOpen: false, message: "" });
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: "success" | "error";
  }>({ visible: false, message: "", type: "success" });

  const handleBase64Change = (value: string) => {
    setBase64Input(value);

    if (!value.trim()) {
      setDisplayedImage("");
      return;
    }

    if (isValidBase64Image(value)) {
      setDisplayedImage(value);
    } else {
      // Don't show error immediately while typing, only when user tries to view
    }
  };

  const handleCopyImage = async () => {
    try {
      const dataUri = toDataUri(displayedImage);
      const response = await fetch(dataUri);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob }),
      ]);
      showToast(t("imageViewer.copiedImage"), "success");
    } catch (error) {
      console.error("Failed to copy image:", error);
      showToast(t("errors.copyFailed"), "error");
    }
  };

  const handleCopyBase64 = async () => {
    try {
      const pureBase64 = extractBase64(displayedImage);
      await navigator.clipboard.writeText(pureBase64);
      showToast(t("imageViewer.copiedBase64"), "success");
    } catch (error) {
      console.error("Failed to copy base64:", error);
      showToast(t("errors.copyFailed"), "error");
    }
  };

  const handleCopyDataUri = async () => {
    try {
      const dataUri = toDataUri(displayedImage);
      await navigator.clipboard.writeText(dataUri);
      showToast(t("imageViewer.copiedDataUri"), "success");
    } catch (error) {
      console.error("Failed to copy data URI:", error);
      showToast(t("errors.copyFailed"), "error");
    }
  };

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2000);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden">
      <div className="flex h-full w-full max-w-3xl flex-col px-4 py-16 sm:py-24">
        <PageHeader />

        <main className="mt-12 flex w-full flex-col gap-6">
          <Base64Input value={base64Input} onChange={handleBase64Change} />

          {displayedImage && (
            <ImageDisplay
              base64={displayedImage}
              onCopyImage={handleCopyImage}
              onCopyBase64={handleCopyBase64}
              onCopyDataUri={handleCopyDataUri}
            />
          )}

          {!displayedImage && base64Input.trim() && !isValidBase64Image(base64Input) && (
            <div className="rounded-lg bg-danger-50 p-4 text-danger-600 dark:border-danger-900 dark:bg-danger-950 dark:text-danger-400">
              <p>{t("errors.invalidBase64")}</p>
            </div>
          )}
        </main>

        <PageFooter />
      </div>

      <Modal
        isOpen={errorDialog.isOpen}
        onOpenChange={(isOpen) => setErrorDialog({ ...errorDialog, isOpen })}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {t("errors.title")}
              </ModalHeader>
              <ModalBody>
                <p>{errorDialog.message}</p>
              </ModalBody>
              <ModalFooter>
                <Button color="primary" onPress={onClose}>
                  {t("errors.ok")}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {toast.visible && (
        <button
          type="button"
          className={`fixed bottom-4 right-4 z-50 rounded-lg px-4 py-3 shadow-lg ${
            toast.type === "success"
              ? "bg-success-500 text-white"
              : "bg-danger-500 text-white"
          }`}
          onClick={() => setToast((prev) => ({ ...prev, visible: false }))}
        >
          {toast.message}
        </button>
      )}
    </div>
  );
}
