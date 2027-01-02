"use client";

import { useState } from "react";

import BarcodeScanner from "@/components/BarcodeScanner";
import ProductForm from "@/components/ProductForm";
import Link from "next/link";

export default function ScanPage() {
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);
  return (
    <main className="barcodeScreen">
      <header>
        <Link href="/">MealMate</Link>
        <Link href="/">← My pantry</Link>
      </header>
      <div>
        <h1>Scan barcode</h1>

        <div className="flex-1 p-4">
          {!scannedBarcode ? (
            <BarcodeScanner onScan={setScannedBarcode} />
          ) : (
            <ProductForm barcode={scannedBarcode} />
          )}
        </div>
      </div>
    </main>
  );
}
