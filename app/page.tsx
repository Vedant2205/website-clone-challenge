import dynamic from "next/dynamic";

const Hero = dynamic(() => import("./components/Hero"), { ssr: false });

export default function Home() {
  return (
    <main>
      <Hero />
      {/* Placeholder anchors for now */}
      <section id="work" className="py-24" />
      <section id="services" className="py-24" />
      <section id="about" className="py-24" />
      <section id="contact" className="py-24" />
    </main>
  );
}
