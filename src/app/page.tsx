import Conversor from "@/components/Conversor";

export default function Home() {
  return (
    <main className="contenedor">
      <header>
        <h1>Conversor de unidades</h1>
        <p>Longitud, peso, temperatura y volumen.</p>
      </header>
      <Conversor />
    </main>
  );
}
