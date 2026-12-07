import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-neutral-50 px-4 text-neutral-900">
      <h1 className="text-center text-3xl font-bold">Ассистент по документам</h1>
      <p className="max-w-md text-center text-neutral-600">
        Отвечает на вопросы по документам компании и показывает источник каждого ответа.
      </p>
      <div className="flex gap-3">
        <Link
          href="sign-in"
          className="rounded-lg bg-[#0E6B5C] px-5 py-3 font-semibold text-white hover:bg-[#09493F]"
        >
          Войти
        </Link>
        <Link
          href="sign-up"
          className="rounded-lg border border-neutral-300 px-5 py-3 font-semibold hover:bg-neutral-100"
        >
          Регистрация
        </Link>
      </div>
    </main>
  );
}