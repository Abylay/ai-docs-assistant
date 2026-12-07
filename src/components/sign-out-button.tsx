"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();

  async function handleClick() {
    await authClient.signOut();
    router.push("/sign-in");
    router.refresh();
  }

  return (
    <button
      onClick={handleClick}
      className="h-11 rounded-lg border boder-neutral-300 bg-white px-4 font-medium hover:bg-neutral-100">
        Выйти
    </button>
  );
}