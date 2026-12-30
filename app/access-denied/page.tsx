import { signIn, signOut } from "@/lib/auth";

export default function AccessDeniedPage() {
  return (
    <main className="mx-auto max-w-sm px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Access denied</h1>
      <p className="mt-2 text-slate-600">
        This Google account is not on the approved list. Ask your team admin for access.
      </p>
      <form
        className="mt-6"
        action={async () => {
          "use server";
          await signOut({ redirect: false });
          // select_account lets the user pick a different Google account.
          await signIn("google", { redirectTo: "/" }, { prompt: "select_account" });
        }}
      >
        <button className="w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 font-medium hover:bg-slate-100">
          Try another account
        </button>
      </form>
    </main>
  );
}
