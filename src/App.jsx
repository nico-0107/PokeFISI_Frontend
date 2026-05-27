import { useState } from 'react';
import MenuPrincipal from './components/MenuPrincipal';
import ConfiguracionIA from './components/ConfiguracionIA';
import SeleccionPokemon from './components/SeleccionPokemon'; // ¡Nueva importación!
import './App.css';
import ArenaBatalla from './components/ArenaBatalla';

function App() {
  const [pantallaActual, setPantallaActual] = useState('menu');
  const [modoJuego, setModoJuego] = useState(null);

  const [equipoElegido, setEquipoElegido] = useState([]);
  const manejarSeleccionModo = (modoSeleccionado) => {
    setModoJuego(modoSeleccionado);
    
    if (modoSeleccionado === 'ia_vs_ia') {
      setPantallaActual('config_ia');
    } else {
      setPantallaActual('seleccion'); 
    }
  };

  const [nombreJugador, setNombreJugador] = useState("Player");
  const [profundidadIA, setProfundidadIA] = useState(1);

  return (
    <div>
      {/* MENÚ PRINCIPAL */}
      {pantallaActual === 'menu' && (
        <MenuPrincipal 
              onSelectMode={manejarSeleccionModo} 
              setNombreJugador={setNombreJugador} 
              setProfundidadIA={setProfundidadIA} 
            />
      )}

      {/* CONFIGURACIÓN IA VS IA */}
      {pantallaActual === 'config_ia' && (
        <ConfiguracionIA 
          onVolver={() => setPantallaActual('menu')}
          onContinuar={(dificultades) => {
            console.log("Dificultades IA:", dificultades);
            setPantallaActual('batalla');
          }}
        />
      )}

      {/* PANTALLA DE SELECCIÓN DE POKÉMON */}
      {pantallaActual === 'seleccion' && (
        <SeleccionPokemon 
          onVolver={() => setPantallaActual('menu')}
          onBatallaLista={(equipo) => {
            console.log("El jugador eligió su equipo:", equipo);
            
            // ¡NUEVO! Guardamos el equipo en la variable que creamos arriba
            setEquipoElegido(equipo); 
            
            setPantallaActual('batalla');
          }}
        />
      )}

      {/* PANTALLA DE BATALLA */}
      {pantallaActual === 'batalla' && (
            <ArenaBatalla 
              equipo={equipoElegido} 
              modoJuego={modoJuego} 
              nombreJugador={nombreJugador} /* <--- ¡ESTO ES VITAL PARA QUE NO DIGA UNDEFINED! */
            />
          )}
    </div>
  );
}

export default App;