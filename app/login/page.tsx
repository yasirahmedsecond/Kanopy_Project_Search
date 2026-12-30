import { redirect } from "next/navigation";
import { isAllowedEmail } from "@/lib/allowlist";
import { auth, signIn } from "@/lib/auth";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const session = await auth();
  if (isAllowedEmail(session?.user?.email)) redirect("/");
  const { error } = await searchParams;

  return (
    <main className="mx-auto max-w-sm px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Kanopy Project Search</h1>
      <p className="mt-2 text-slate-600">Sign in with an approved Google account.</p>
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          Sign-in failed. Please try again.
        </p>
      )}
      <form
        className="mt-6"
        action={async () => {
          "use server";
          await signIn("google", { redirectTo: "/" });
        }}
      >
        <button className="w-full rounded-md bg-emerald-700 px-4 py-2.5 font-medium text-white hover:bg-emerald-800">
          Sign in with Google
        </button>
      </form>
    </main>
  );
}
