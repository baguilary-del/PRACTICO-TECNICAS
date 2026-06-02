import { useState } from "react";
import estefania1 from "../assets/estefania1.png";
import hero from "../assets/hero.png";

function Interacciones() {
  const [texto, setTexto] = useState("Bienvenido a mi Landing Page");
  const [mostrar, setMostrar] = useState(false);
  const [contador, setContador] = useState(0);
  const [color, setColor] = useState("white");
  const [imagen, setImagen] = useState(estefania1);

  const cambiarImagen = () => {
    setImagen(imagen === estefania1 ? hero : estefania1);
  };

  return (
    <section
      style={{
        backgroundColor: color,
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h2>Interacciones con React</h2>

      {/* Cambiar texto */}
      <h3>{texto}</h3>

      <button
        onClick={() =>
          setTexto("¡Gracias por visitar mi Landing Page!")
        }
      >
        Cambiar texto
      </button>

      <br />
      <br />

      {/* Mostrar u ocultar información */}
      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? "Ocultar información" : "Mostrar información"}
      </button>

      {mostrar && (
        <p>
          Soy Brithanny Stefania Aguilar Yagual, tengo 20 años y soy de
          Guayaquil, Ecuador.
        </p>
      )}

      <br />
      <br />

      {/* Cambiar color */}
      <button
        onClick={() =>
          setColor(color === "white" ? "#dff6ff" : "white")
        }
      >
        Cambiar color
      </button>

      <br />
      <br />

      {/* Contador */}
      <button onClick={() => setContador(contador + 1)}>
        Me gusta ❤️
      </button>

      <p>Likes: {contador}</p>

      <br />

      {/* Imagen */}
      <img
        src={imagen}
        alt="Brithanny"
        width="250"
        style={{ borderRadius: "10px" }}
      />

      <br />
      <br />

      <button onClick={cambiarImagen}>
        Cambiar imagen
      </button>
    </section>
  );
}

export default Interacciones;