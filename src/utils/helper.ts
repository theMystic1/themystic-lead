import type { FieldValues } from "react-hook-form";

export const submitForm = async (payload: FieldValues) => {
  let url;
  if (import.meta.env.MODE === "development")
    url = import.meta.env.VITE_API_URL;
  else url = import.meta.env.VITE_PROD_API_URL;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // tells server this is JSON
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }

  // const data = await res.json(); // parse response as JSON
  // console.log("Server response:", data);
};
