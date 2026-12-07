"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

type Mode = "sign-in" | "sign-up";

// Better Auth возвращает ошибки по-английски, поэтому переводим их по коду
const errorMessages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Неверный email или пароль.",
  USER_ALREADY_EXISTS: "Пользователь с таким email уже зарегистрирован.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Пользователь с таким email уже зарегистрирован.",
  PASSWORD_TOO_SHORT: "Пароль слишком короткий: нужно минимум 8 символов.",
};

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const isSignUp = mode === "sign-up";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));

    const { error } = isSignUp
      ? await authClient.signUp.email({ name: String(form.get("name")), email, password })
      : await authClient.signIn.email({ email, password });

    setLoading(false);
    if (error) {
      setError(
        (error.code && errorMessages[error.code]) ??
          "Не получилось. Проверьте данные и попробуйте ещё раз.",
      );
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form
      // method="post": если нажать кнопку до загрузки JS, пароль не попадёт в адресную строку
      method="post"
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6"
    >
      <h1 className="text-2xl font-bold">{isSignUp ? "Регистрация" : "Вход"}</h1>

      {isSignUp && (
        <label className="flex flex-col gap-1 text-sm font-medium">
          Имя
          <input name="name" required className="h-11 rounded-lg border border-neutral-300 px-3" />
        </label>
      )}
      <label className="flex flex-col gap-1 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-11 rounded-lg border border-neutral-300 px-3"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Пароль
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={isSignUp ? "new-password" : "current-password"}
          className="h-11 rounded-lg border border-neutral-300 px-3"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="h-11 rounded-lg bg-[#0E6B5C] font-semibold text-white hover:bg-[#09493F] disabled:opacity-60"
      >
        {loading ? "Подождите…" : isSignUp ? "Создать аккаунт" : "Войти"}
      </button>

      <p className="text-sm text-neutral-600">
        {isSignUp ? "Уже есть аккаунт? " : "Нет аккаунта? "}
        <Link href={isSignUp ? "/sign-in" : "/sign-up"} className="font-medium text-[#0E6B5C] underline">
          {isSignUp ? "Войти" : "Зарегистрироваться"}
        </Link>
      </p>
    </form>
  );
}