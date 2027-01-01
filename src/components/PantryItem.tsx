"use client";
import { useStorage } from "@/contexts/StorageContext";
import { useState } from "react";
export default function PantryItem(
  item: ReturnType<typeof useStorage>["items"][number],
) {
  const { updateItem, removeItem } = useStorage();
  const [edit, toggle] = useState(false);
  if (edit)
    return (
      <form
        className="adjust"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const name = String(data.get("name")).trim();
          if (name) {
            updateItem(item.id, {
              name,
              quantity: Number(data.get("quantity")),
            });
            toggle(false);
          }
        }}
      >
        <input
          aria-label="Product name"
          name="name"
          defaultValue={item.name}
          required
        />
        <input
          aria-label="Quantity"
          name="quantity"
          defaultValue={item.quantity}
          type="number"
          min="1"
          required
        />
        <button>Save</button>
        <button type="button" onClick={() => toggle(false)}>
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            if (confirm("Remove " + item.name + "?")) removeItem(item.id);
          }}
        >
          Remove
        </button>
      </form>
    );
  return (
    <article>
      {item.imageUrl && <img alt="" src={item.imageUrl} width="44" />}
      <div>
        <strong>{item.name}</strong>
        <small>
          {[
            item.brand,
            item.barcode,
            new Date(item.addedDate).toLocaleDateString("en-GB"),
          ]
            .filter(Boolean)
            .join(" · ")}
        </small>
      </div>
      <button
        disabled={item.quantity <= 1}
        aria-label={"Decrease " + item.name}
        onClick={() => updateItem(item.id, { quantity: item.quantity - 1 })}
      >
        −
      </button>
      <output>{item.quantity}</output>
      <button
        aria-label={"Increase " + item.name}
        onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })}
      >
        +
      </button>
      <button onClick={() => toggle(true)}>Edit</button>
    </article>
  );
}
