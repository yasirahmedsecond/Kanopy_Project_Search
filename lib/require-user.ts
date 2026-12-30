import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { isAllowedEmail } from "@/lib/allowlist";

/**
 * Call at the top of every protected page, before reading any data.
 * The allowlist is checked again here so that removing an email also
 * cuts off sessions that already exist.
 */
export async function requireUser(): Promise<{ email: string }> {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) redirect("/login");
  if (!isAllowedEmail(email)) redirect("/access-denied");

  return { email };
}
