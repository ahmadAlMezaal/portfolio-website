import type { Metadata } from "next";
import { NotFoundTerminal } from "@/components/NotFoundTerminal";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: `404 | ${personalInfo.name}`,
  description: "That path does not exist.",
  alternates: {
    canonical: null,
  },
};

const NotFound = () => (
  <main className="min-h-screen flex items-center justify-center px-4 py-20">
    <NotFoundTerminal />
  </main>
);

export default NotFound;
