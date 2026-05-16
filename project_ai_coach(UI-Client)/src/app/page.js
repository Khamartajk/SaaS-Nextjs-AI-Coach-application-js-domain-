import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="mb-4 text-5xl font-extrabold leading-tight text-black dark:text-white sm:text-6xl">
          Welcome to <span className="text-blue-600">Tech With Qamar!</span>
        </h1>
        <p className="mb-8 max-w-xl text-lg text-gray-700 dark:text-gray-300 sm:text-xl">
          Like, Subscribe and Share my channel to support me!{" "}
        </p>
        <Button variant="destructive">Shadcn Button</Button>
      </main>
    </div>
  );
}
