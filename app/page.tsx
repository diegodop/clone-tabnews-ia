import { Suspense } from "react";
import ConfettiEffect from "@/app/components/confetti-lazy";

const TABNEWS_CONTENTS_API =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function getTotalContents(): Promise<number | null> {
  try {
    const response = await fetch(TABNEWS_CONTENTS_API, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const totalRows = response.headers.get("x-pagination-total-rows");
    return totalRows ? Number(totalRows) : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return (
    <p className="text-base text-zinc-600 dark:text-zinc-400">
      {totalContents !== null
        ? `${totalContents.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
        : "Não foi possível carregar o total de conteúdos publicados."}
    </p>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-24 text-center dark:bg-black">
      <ConfettiEffect />
      <main className="flex max-w-xl flex-col items-center gap-6">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black sm:text-4xl dark:text-zinc-50">
          Quebrado de propósito para testar o CI
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>
        <Suspense
          fallback={
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Carregando total de conteúdos publicados...
            </p>
          }
        >
          <TotalContents />
        </Suspense>
        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#383838] dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Visitar o site oficial do TabNews
        </a>
      </main>
    </div>
  );
}
