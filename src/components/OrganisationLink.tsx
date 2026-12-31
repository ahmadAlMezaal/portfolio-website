import type { Organisation } from "@/types";

export const OrganisationLink = ({ organisation }: { organisation: Organisation }) => (
  <a
    href={organisation.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-[rgb(var(--accent-rgb))] underline underline-offset-4 hover:text-gray-100 transition-colors"
  >
    {organisation.name}
  </a>
);
