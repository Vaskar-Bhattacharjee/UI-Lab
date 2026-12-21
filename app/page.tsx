import ParticleText from "./Components/particle";

export default function Home() {
  return (
    <main className="h-svh w-full overflow-hidden bg-[#06070b]">
      <ParticleText
        text="Build"
        className="h-full w-full"
        background="#06070b"
        particleColor="#ffffff"
      />
    </main>
  );
}