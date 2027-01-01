"use client";
import { useStorage } from "@/contexts/StorageContext";
import { useState } from "react";
import Link from "next/link";
import PantryItem from "@/components/PantryItem";

export default function Pantry() {
  const { items, addItem } = useStorage();
  const [q, search] = useState("");
  const [name, type] = useState("");
  const visible = items
    .slice()
    .reverse()
    .filter((i) =>
      [i.name, i.brand, i.barcode]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
    );
  const shelves = new Map<string, typeof items>();
  for (const item of visible) {
    const category = item.categories?.split(",")[0]?.trim() || "General";
    shelves.set(category, [...(shelves.get(category) || []), item]);
  }
  return (
    <main className="shelf">
      <header>
        <strong>MealMate</strong>
        <span>
          {items.reduce((n, i) => n + i.quantity, 0)} items · On this device
        </span>
      </header>
      <section className="counter">
        <div>
          <h1>My pantry</h1>
          <p>Scan a package or add a staple by name.</p>
          <div className="codes">
            <Link href="/scan">
              <i aria-hidden="true" /> Scan barcode
            </Link>
            <Link href="/enter">Enter barcode</Link>
          </div>
        </div>
        <svg
          viewBox="0 0 320 205"
          role="img"
          aria-label="Olive oil, canned tomatoes and a bag of pasta on a shelf"
        >
          <path
            fill="#235344"
            d="M54 13h21v38q0 11 14 20v120H39V71q15-9 15-20Z"
          />
          <path fill="#f2c462" d="M52 7h25v18H52zM44 90h40v68H44z" />
          <ellipse
            cx="64"
            cy="124"
            rx="12"
            ry="19"
            transform="rotate(25 64 124)"
            fill="#426239"
          />
          <path fill="#e5a639" d="M115 38h103l-7 25 12 128H104l15-128Z" />
          <path fill="#fff4d4" d="M117 76h94v76h-94z" />
          <text
            x="164"
            y="108"
            textAnchor="middle"
            fill="#23483c"
            fontSize="23"
            fontWeight="900"
          >
            PASTA
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              stroke="#d28627"
              strokeWidth="4"
              d={"M" + (130 + i * 15) + " 120l8 19"}
            />
          ))}
          <path fill="#e65a37" d="M201 95h82v96h-82z" />
          <path stroke="#193b31" strokeWidth="6" d="M199 95h86M199 189h86" />
          <circle cx="242" cy="144" r="29" fill="#ffedcc" />
          <circle cx="242" cy="148" r="18" fill="#de4223" />
          <path fill="#20553b" d="M241 137l-12-12 12 3 6-9 1 10 10 1Z" />
          <path stroke="#183c32" strokeWidth="6" d="M6 194H314" />
        </svg>
      </section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          addItem({ name: name.trim(), barcode: "", quantity: 1 });
          type("");
          search("");
        }}
      >
        <input
          aria-label="Item name"
          placeholder="e.g. Brown rice"
          value={name}
          onChange={(e) => type(e.target.value)}
          required
          maxLength={90}
        />
        <button disabled={!name.trim()}>+ Add item</button>
      </form>
      <div className="inventory">
        <h2>On the shelf</h2>
        {items.length > 0 && (
          <input
            type="search"
            aria-label="Find an item"
            placeholder="Find an item"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        )}
      </div>
      {!visible.length && (
        <p role="status">
          {items.length
            ? "No matches. Try another name or barcode."
            : "Your shelves are empty. Add your first item above."}
        </p>
      )}
      {Array.from(shelves, ([label, products]) => (
        <section key={label}>
          <h3>
            {label} · {products.length}
          </h3>
          {products.map((item) => (
            <PantryItem key={item.id} {...item} />
          ))}
        </section>
      ))}
    </main>
  );
}
