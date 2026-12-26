
import MatrixBackground from "./components/MatrixBackground";
import LoadingScreen from "./components/LoadingScreen";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">

      {/* Matrix Background */}
      <MatrixBackground />

      {/* Dark Overlay */}
      <div className="fixed inset-0 z-[1] bg-black/65" />

      {/* Loading Interface */}
      <div className="relative z-10">
        <LoadingScreen />
      </div>

    </main>
  );
}
