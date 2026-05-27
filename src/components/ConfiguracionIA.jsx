import { useState } from 'react';
import './ConfiguracionIA.css';

function ConfiguracionIA({ onVolver, onContinuar }) {
  // Guardamos la selección de cada IA
  const [difCansaya, setDifCansaya] = useState(null);
  const [difSegovia, setDifSegovia] = useState(null);

  // Verificamos si ambos ya fueron seleccionados para habilitar el botón de continuar
  const ambosSeleccionados = difCansaya !== null && difSegovia !== null;

  const manejarContinuar = () => {
    if (ambosSeleccionados) {
      onContinuar({ cansaya: difCansaya, segovia: difSegovia });
    }
  };

  const hacerClic = (accion) => {
    const audio = new Audio('/PokemonAButton.mp3');
    audio.volume = 0.4;
    audio.play().catch(e => console.log(e));
    if (accion) accion();
  };

  return (
    <div className="config-ia-container">
      <h1 className="titulo-ia">Configuración de IA</h1>
      
      <div className="paneles-container">
        
        {/* PANEL MAESTRO CANSAYA */}
        <div className="panel-entrenador">
          <h2 className="nombre-entrenador cansaya">Maestro Cansaya</h2>
          <div className="botones-dificultad">
            <button 
              className={`btn-modo facil ${difCansaya === 'facil' ? 'activo' : ''}`}
              onClick={() => hacerClic(() => setDifCansaya('facil'))}
            >Fácil</button>
            <button 
              className={`btn-modo medio ${difCansaya === 'medio' ? 'activo' : ''}`}
              onClick={() => hacerClic(()=> setDifCansaya('medio'))}
            >Medio</button>
            <button 
              className={`btn-modo dificil ${difCansaya === 'dificil' ? 'activo' : ''}`}
              onClick={() => hacerClic(()=> setDifCansaya('dificil'))}
            >Difícil</button>
          </div>
        </div>

        <div className="vs-texto">VS</div>

        {/* PANEL ENTRENADOR SEGOVIA */}
        <div className="panel-entrenador">
          <h2 className="nombre-entrenador segovia">Entrenador Segovia</h2>
          <div className="botones-dificultad">
            <button 
              className={`btn-modo facil ${difSegovia === 'facil' ? 'activo' : ''}`}
              onClick={() => hacerClic(() => setDifSegovia('facil'))}
            >Fácil</button>
            <button 
              className={`btn-modo medio ${difSegovia === 'medio' ? 'activo' : ''}`}
              onClick={() => hacerClic(() => setDifSegovia('medio'))}
            >Medio</button>
            <button 
              className={`btn-modo dificil ${difSegovia === 'dificil' ? 'activo' : ''}`}
              onClick={() => hacerClic(() => setDifSegovia('dificil'))}
            >Difícil</button>
          </div>
        </div>

      </div>

      {difCansaya === 'medio' && (
              <div className="selector-profundidad" style={{ marginTop: '30px', textAlign: 'center', animation: 'aparecerYDesaparecer 0.5s forwards' }}>
                <h4 style={{ color: '#fbbf24', fontSize: '0.8rem', marginBottom: '15px' }}>
                  Profundidad (Minimax):
                </h4>
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                  {[1, 2, 3, 4].map((num) => (
                    <button 
                      key={num}
                      className={`btn-hex ${profundidad === num ? 'btn-ataque' : 'btn-cancelar'}`}
                      style={{ width: '60px', height: '50px', fontSize: '1.2rem', padding: '0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                      onClick={() => hacerClic(() => setProfundidad(num))}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            )}

      {/* BOTONES DE NAVEGACIÓN */}
      <div className="navegacion-inferior">
        <button className="btn-texto" onClick={() => hacerClic(onVolver)}>
          &lt; Volver al Menú
        </button>

        {/* Este botón solo aparece cuando ya elegiste la dificultad de ambos */}
        {ambosSeleccionados && (
          <button className="btn-continuar flip-animacion" onClick={manejarContinuar}>
            Empezar la batalla &gt;
          </button>
        )}
      </div>
    </div>
  );
}

export default ConfiguracionIA;