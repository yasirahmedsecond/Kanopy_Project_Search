import Link from "next/link";

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{message}</p>
      <Link href="/" className="mt-4 inline-block text-sm text-emerald-700 underline">
        Show all projects
      </Link>
    </div>
  );
}
