import { Missing } from "@/components/missing";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "404 — Rajesh" };

export default function ExplicitNotFoundPage() {
  return <Missing />;
}
