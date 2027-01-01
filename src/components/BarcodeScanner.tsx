"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Html5Qrcode } from "html5-qrcode";

export default function BarcodeScanner({
  onScan,
}: {
  onScan: (barcode: string) => void;
}) {
  const [attempt, retry] = useState(0);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    let scanner: Html5Qrcode | undefined;
    let detected = false;
    function stop() {
      if (scanner?.isScanning) void scanner.stop().catch(() => {});
    }
    async function start() {
      try {
        if (!navigator.mediaDevices?.getUserMedia)
          throw new Error("Unavailable");
        scanner = new Html5Qrcode("reader");
        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            aspectRatio: 1,
            qrbox: (width, height) => ({
              width: Math.min(250, Math.floor(width * 0.94)),
              height: Math.min(150, Math.floor(height * 0.65)),
            }),
          },
          (value) => {
            if (cancelled || detected || !value.trim()) return;
            detected = true;
            onScan(value.trim());
          },
          () => {},
        );
        if (cancelled) stop();
      } catch (reason) {
        if (!cancelled)
          setError(
            /NotAllowed|SecurityError|denied/i.test(String(reason))
              ? "Camera access is blocked. Allow camera access in your browser’s site settings, then try again."
              : "Camera unavailable. Check that your camera is connected and that another app isn’t using it.",
          );
      }
    }
    const timer = setTimeout(start, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      stop();
    };
  }, [attempt, onScan]);
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div
        id="reader"
        hidden={!!error}
        className="w-full aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden"
      />
      {error ? (
        <div className="rounded-xl border p-5 space-y-4">
          <p role="alert">{error}</p>
          <button
            type="button"
            className="min-h-12 rounded-lg bg-emerald-900 text-white px-5 font-semibold"
            onClick={() => {
              setError("");
              retry((n) => n + 1);
            }}
          >
            Try camera again
          </button>
        </div>
      ) : (
        <p className="mt-4">Position the barcode within the frame to scan</p>
      )}
      <Link
        href="/enter"
        className="inline-flex items-center min-h-12 underline underline-offset-4"
      >
        Enter barcode manually
      </Link>
    </div>
  );
}
