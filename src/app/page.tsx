import type { Metadata } from "next";
import PageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Pagani Zonda | Experiencing Art",
  description: "A breathtaking scrollytelling experience of the Pagani Zonda.",
};

export default function Home() {
  return <PageClient />;
}
