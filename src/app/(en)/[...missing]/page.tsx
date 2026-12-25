import { notFound } from "next/navigation";

// Every address without a page of its own: the 404 in the language of its layout.
export default function Missing() {
  notFound();
}
