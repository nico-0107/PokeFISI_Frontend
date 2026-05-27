import { useState, useEffect } from 'react';
import { pokemonData, getSpriteUrl, getCryUrl } from '../data/DataPokemon';
import './ArenaBatalla.css';

function ArenaBatalla({ equipo, modoJuego, nombreJugador }) {
  const [mostrandoIntro, setMostrandoIntro] = useState(true);
  
  // --- ESTADOS ---
  const [mensaje, setMensaje] = useState("");
  const [keyMensaje, setKeyMensaje] = useState(0); 
  const [menuActivo, setMenuActivo] = useState('principal'); 
  const hacerClic = (accion) => {
    const audio = new Audio('/PokemonAButton.mp3');
    audio.volume = 0.2;
    audio.play().catch(e => console.log(e));
    if (accion) accion();
  };

  const entrenador = nombreJugador ? nombreJugador : "Player";

  if (!equipo || equipo.length === 0) {
    return <div style={{ color: 'white', textAlign: 'center', marginTop: '20vh' }}>Cargando combate...</div>;
  }

  // NUEVO: Para saber qué Pokémon está peleando actualmente (empieza con el primero, índice 0)
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [animandoRetirada, setAnimandoRetirada] = useState(false);

  if (!equipo || equipo.length === 0) {
    return <div style={{ color: 'white', textAlign: 'center', marginTop: '20vh' }}>Cargando combate...</div>;
  }

  // Ahora miPokemon es dinámico según el índice que elijas
  const miPokemon = equipo[indiceActivo];
  const enemigo = pokemonData[11]; 

  const reproducirGrito = (idPokemon) => {
    const audio = new Audio(getCryUrl(idPokemon));
    audio.volume = 0.15; // Volumen al 30% para que no te asuste
    audio.play().catch(e => console.log("Audio bloqueado:", e));
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setKeyMensaje(prev => prev + 1); 
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setMostrandoIntro(false);
      // Usamos equipo[0].name para la intro, así no depende de miPokemon
      mostrarMensaje(`¡Maestro Yanfri elige a ${enemigo.name}! ¿Qué hará ${equipo[0].name}?`);
      
      reproducirGrito(enemigo.id);
      setTimeout(() => {
        reproducirGrito(equipo[0].id);
      }, 800);

    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const cancelarAtaque = () => {
    setMenuActivo('principal');
  };

  
  const manejarCambioPokemon = (index) => {
    if (index === indiceActivo) {
      mostrarMensaje(`¡${miPokemon.name} ya está en combate!`);
    } else {
      const pokeAnterior = miPokemon.name;
      const pokeNuevo = equipo[index].name;
      
      setMenuActivo('principal'); 
      mostrarMensaje(`¡${entrenador}: Regresa ${pokeAnterior}! ¡Adelante, ${pokeNuevo}!`);
      
      // 1. Iniciamos la animación de retirada
      setAnimandoRetirada(true);

      // 2. Esperamos 1200ms (lo que dura la animación) antes de cambiar los datos
      setTimeout(() => {
        setIndiceActivo(index); // Cambia el sprite y la vida
        setAnimandoRetirada(false); // Quita la animación para que el nuevo Pokémon entre normal
        reproducirGrito(equipo[index].id);
      }, 1200);
    }
  };

  return (
    <div className="arena-container">
      {mostrandoIntro && (
        <div className="intro-batalla">
          <img src="/Pokeball-batalla.png" alt="Pokebola" className="pokebola-giratoria" />
        </div>
      )}

      {!mostrandoIntro && (
        <div className="interfaz-batalla">
          
          <div className="hud-enemigo">
            <div className="info-basica">
              <span className="nombre">{enemigo.name}</span>
              <span className="nivel">Lv. {enemigo.level}</span>
            </div>
            <div className="barra-hp-contenedor">
              <div className="etiqueta-hp">HP</div>
              <div className="barra-fondo"><div className="barra-salud verde"></div></div>
            </div>
          </div>

          <div className="hud-jugador">
            <div className="info-basica">
              <span className="nombre">{miPokemon.name}</span>
              <span className="nivel">Lv. {miPokemon.level}</span>
            </div>
            <div className="barra-hp-contenedor">
              <div className="etiqueta-hp">HP</div>
              <div className="barra-fondo"><div className="barra-salud verde"></div></div>
            </div>
            <div className="hp-numerico">
              {miPokemon.stats.hp} / {miPokemon.stats.hp}
            </div>
          </div>

          <img src={getSpriteUrl(enemigo.id, 'front')} alt={enemigo.name} className="sprite-batalla enemigo" />
          <img 
            src={getSpriteUrl(miPokemon.id, 'back')} 
            alt={miPokemon.name} 
            className={`sprite-batalla jugador ${animandoRetirada ? 'animacion-retirada' : 'animacion-entrada'}`} 
          />

          <div className="panel-inferior">
            
            <div className="indicador-equipo">
              {equipo.map((poke, index) => (
                <img key={index} src="/Pokeball-batalla.png" alt="poke" className="icono-pokebola-mini" />
              ))}
            </div>

            {mensaje && (
              <div key={keyMensaje} className="caja-texto animacion-desvanecer">
                <p>{mensaje}</p>
              </div>
            )}

            <div className="seccion-derecha">
              
              {/* MENÚ NORMAL Y ATAQUES */}
              {menuActivo !== 'equipo' && (
                <div className="menu-acciones">
                  {menuActivo === 'principal' && (
                    <>
                      <button className="btn-hex btn-luchar" onClick={() => hacerClic(() => setMenuActivo('ataques'))}>
                        <img src={getSpriteUrl(miPokemon.id, 'front')} className="mini-sprite-btn" />
                        Luchar
                      </button>
                      <button className="btn-hex btn-mochila" onClick={() => hacerClic(() => mostrarMensaje("No es el momento de usar la mochila."))}>Mochila</button>
                      
                      <button className="btn-hex btn-pokemon" onClick={() => hacerClic(() => setMenuActivo('equipo'))}>Pokémon</button>
                      
                      <button className="btn-hex btn-huir" onClick={() => hacerClic(() => mostrarMensaje("¡No puedes huir de un combate de entrenador!"))}>Huir</button>
                    </>
                  )}

                  {menuActivo === 'ataques' && (
                    <>
                      {/* Como estos ataques aún no hacen nada, solo les pasamos hacerClic() vacío para que suenen */}
                      <button className="btn-hex btn-ataque" onClick={() => hacerClic()} style={{ top: '0', left: '0' }}>Ataque 1</button>
                      <button className="btn-hex btn-ataque" onClick={() => hacerClic()} style={{ top: '0', right: '0' }}>Ataque 2</button>
                      <button className="btn-hex btn-ataque" onClick={() => hacerClic()} style={{ top: '65px', left: '0' }}>Ataque 3</button>
                      <button className="btn-hex btn-ataque" onClick={() => hacerClic()} style={{ top: '65px', right: '0' }}>Ataque 4</button>
                      
                      <button className="btn-hex btn-cancelar" style={{ top: '130px', left: '125px' }} onClick={() => hacerClic(cancelarAtaque)}>Volver</button>
                    </>
                  )}
                </div>
              )}

              {/* NUEVO: MENÚ DE SELECCIÓN DE EQUIPO */}
              {menuActivo === 'equipo' && (
                <div className="menu-equipo">
                  <h3 className="titulo-equipo-mini">Elige un Pokémon</h3>
                  <div className="grilla-equipo-mini">
                    {equipo.map((poke, index) => (
                      <button 
                        key={index} 
                        className={`tarjeta-poke-mini ${index === indiceActivo ? 'activo' : ''}`}
                        onClick={() => hacerClic(() => manejarCambioPokemon(index))}
                      >
                        <img src={getSpriteUrl(poke.id, 'front')} alt={poke.name} />
                        <div className="datos-poke-mini">
                          <span className="nom">{poke.name}</span>
                          <span className="lvl">Lv. {poke.level}</span>
                          <span className="hp">HP: {poke.stats.hp}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button className="btn-cancelar-equipo" onClick={() => hacerClic(cancelarAtaque)}>
                    Cancelar
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArenaBatalla;