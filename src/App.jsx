import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Interacciones from "./components/Interacciones";
function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="cards">
        <Card
          titulo="Datos Personales"
          descripcion="18 años, Guayaquil, Ecuador, 1.50 m y 48 kg."
        />

        <Card
          titulo="Habilidades"
          descripcion="Responsable, creativa y con capacidad para trabajar en equipo."
        />

        <Card
          titulo="Intereses"
          descripcion="Programación, React, tecnología y desarrollo web."
        />

        <Card
          titulo="Metas"
          descripcion="Convertirme en una profesional del área tecnológica."
        />
      </section>
      <Interacciones />
      <Footer />
    </>
  );
}

export default App;