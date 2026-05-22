import { useState } from 'react';
import './MenuPrincipal.css';

function MenuPrincipal({ onSelectMode }) {
  // Empezamos mostrando los 'modos'. Cuando elijan humano, cambiaremos a 'dificultades'
  const [vistaActual, setVistaActual] = useState('modos');
  const hacerClic = (accion) => {
    const audio = new Audio('/PokemonAButton.mp3');
    audio.volume = 0.4; // Ajusta el volumen a tu gusto
    audio.play().catch(e => console.log("Audio bloqueado:", e));
    if (accion) accion(); // Ejecuta la acción original del botón
  };

  return (
    <div className="menu-container">
      <div className="menu-content">
        <img src="/logo-pokefisi.png" alt="Logo PokeFISI" className="logo-juego" />
        <p className="subtitulo">Elige tu modo de batalla</p>
        
        <div className="botones-container">
          
          {/* VISTA 1: MODOS DE JUEGO */}
          {vistaActual === 'modos' && (
            <>
              <button 
                className="btn-modo humano" 
                onClick={() => hacerClic(() => setVistaActual('dificultades'))}
              >
                <img src="/red-sprite.png" alt="Icono Red" className="icono-red" />
                <span>Humano vs IA</span>
              </button>
              
              <button 
                className="btn-modo ia" 
                onClick={() => hacerClic(() => onSelectMode('ia_vs_ia'))}
              >
                <img src="/pokebola-sprite.png" alt="Icono Pokebola" className="icono-pokebola" />
                <span>IA vs IA</span>
              </button>
            </>
          )}

          {/* VISTA 2: DIFICULTADES (Aparecen girando) */}
          {vistaActual === 'dificultades' && (
            <>
              <button 
                className="btn-modo facil flip-animacion" 
                onClick={() => hacerClic(() => onSelectMode('humano_vs_ia_facil'))}
              >
                <span>Fácil</span>
              </button>

              <button 
                className="btn-modo medio flip-animacion retraso-1" 
                onClick={() => hacerClic(() => onSelectMode('humano_vs_ia_medio'))}
              >
                <span>Medio</span>
              </button>

              <button 
                className="btn-modo dificil flip-animacion retraso-2" 
                onClick={() => hacerClic(() => onSelectMode('humano_vs_ia_dificil'))}
              >
                <span>Difícil</span>
              </button>

              {/* Un pequeño botón para regresar por si se arrepienten */}
              <button 
                className="btn-texto flip-animacion retraso-3" 
                onClick={() => hacerClic(() => setVistaActual('modos'))}
              >
                Volver atrás
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MenuPrincipal;