import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1 className="text-4xl font-bold">Welcome to Imaginify</h1>
      <p className="mt-4">AI-powered image generation at your fingertips.</p>
      <div className="mt-8">
        <Image
          src="/assets/images/hero-bg.png"
          alt="Hero Background"
          layout="responsive"
          width={1200}
          height={600}
        />
      </div>
      <div className="mt-4">hust hellow world</div>
    </main>
  );
}
