// Généré par _socle/outils/polices/figer-polices.mjs le 2026-12-03 : ne pas modifier à la main.
// Mêmes fichiers préchargés que next/font avant le figeage.
import { preload } from "react-dom";

export const POLICES_PRECHARGEES = [
  "/polices/poppins-normal-latin-300.643e38d8.woff2",
  "/polices/poppins-normal-latin-400.3dc5d0c5.woff2",
  "/polices/poppins-normal-latin-500.289e0afc.woff2",
  "/polices/poppins-normal-latin-600.872e8629.woff2",
  "/polices/poppins-normal-latin-700.197a3cbd.woff2"
] as const;

export function prechargerPolices() {
  for (const href of POLICES_PRECHARGEES) {
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "" });
  }
}
