import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <Image src="/brand/logo-mark.webp" alt="" width={96} height={80} priority />
      <p className="font-mono text-sm text-accent">{"// home"}</p>
      <h1 className="text-display font-semibold">Achraf Sakout</h1>
      <p className="text-muted-fg">Développeur Full Stack Senior · Java · Spring · Angular</p>
    </main>
  );
}
