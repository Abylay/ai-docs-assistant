import { AuthForm } from "@/components/auth-form";

export default function SignUpPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-neutral-50 px-4 text-neutral-900">
      <AuthForm mode="sign-up" />
    </main>
  );
}