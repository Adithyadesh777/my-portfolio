
import MatrixBackground from "./components/MatrixBackground";
import LoadingScreen from "./components/LoadingScreen";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">

      {/* Hacker Background Image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hacker-background.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="fixed inset-0 z-[1] bg-black/35 pointer-events-none" />

      {/* Matrix Animation */}
      <MatrixBackground />

      {/* Loading Interface */}
      <div className="relative z-10">
        <LoadingScreen />
      </div>

    </main>
  );
}
