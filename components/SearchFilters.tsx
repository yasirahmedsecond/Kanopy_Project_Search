import Form from "next/form";
import Link from "next/link";
import type { Filters } from "@/lib/search";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/lib/types";

const field = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base";

export function SearchFilters({ q, type, status }: Filters) {
  return (
    // The key resets the inputs when the URL changes (Clear, back button).
    <Form key={`${q}|${type}|${status}`} action="/" className="flex flex-col gap-3 sm:flex-row">
      <input
        type="search"
        name="q"
        defaultValue={q}
        maxLength={100}
        placeholder="Search title, organisation, tags…"
        aria-label="Search projects"
        className={`${field} sm:flex-1`}
      />
      <select name="type" defaultValue={type} aria-label="Type" className={`${field} capitalize sm:w-40`}>
        <option value="">All types</option>
        {PROJECT_TYPES.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <select name="status" defaultValue={status} aria-label="Status" className={`${field} capitalize sm:w-40`}>
        <option value="">All statuses</option>
        {PROJECT_STATUSES.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <button className="rounded-md bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800">
        Search
      </button>
      {(q || type || status) && (
        <Link href="/" className="self-center text-sm text-slate-600 underline">
          Clear
        </Link>
      )}
    </Form>
  );
}
