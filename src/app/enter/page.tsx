"use client";

import { useState } from "react";

import ProductForm from "@/components/ProductForm";
import Link from "next/link";

export default function EnterPage() {
  const [barcode, setBarcode] = useState("");
  const [error, setError] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcode.trim()) {
      setError("Please enter a barcode");
      return;
    }
    setError("");
    setShowProductForm(true);
  };

  return (
    <main className="barcodeScreen">
      <header>
        <Link href="/">MealMate</Link>
        <Link href="/">← My pantry</Link>
      </header>
      <div>
        <h1>Enter barcode</h1>

        {!showProductForm ? (
          <form
            onSubmit={handleBarcodeSubmit}
            className="max-w-md mx-auto space-y-6"
          >
            <div>
              <label
                htmlFor="barcode"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Barcode
              </label>
              <input
                type="text"
                id="barcode"
                inputMode="numeric"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                className="w-full px-4 py-3 text-lg font-mono bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
                placeholder="Enter barcode number"
              />
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white text-lg font-medium rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Continue
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-8">
            <ProductForm barcode={barcode} />
          </div>
        )}
      </div>
    </main>
  );
}
