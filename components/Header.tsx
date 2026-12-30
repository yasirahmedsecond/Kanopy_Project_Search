import Link from "next/link";
import { signOut } from "@/lib/auth";

export function Header({ email }: { email: string }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="font-semibold">
          Kanopy Project Search
        </Link>
        <form
          className="flex min-w-0 items-center gap-3 text-sm"
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <span className="truncate text-slate-500">{email}</span>
          <button className="shrink-0 rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-100">
            Sign out
          </button>
        </form>
      </div>
    </header>
  );
}
