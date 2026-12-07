import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { SignOutButton } from "@/components/sign-out-button";
import { auth } from "@/lib/auth";

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-neutral-50 px-4 text-neutral-900">
      <Suspense fallback={<p className="text-neutral-500">Загрузка…</p>}>
        <UserPanel />
      </Suspense>
    </main>
  );
}

async function UserPanel() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  return (
    <>
      <h1 className="text-2xl font-bold">Привет, {session.user.name}!</h1>
      <p className="text-neutral-600">Вы вошли как {session.user.email}. Здесь скоро появится чат.</p>
      <SignOutButton />
    </>
  );
}