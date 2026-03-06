import {useState} from 'react';
import Pregunta from './components/pregunta';
import Formulario from './components/formulario';
import Listado from './components/lista';
import Total from './components/total';

function App() {


  const [presupuesto,setPresupuesto] =  useState(0);
  const [restante,setRestante] = useState(0);
  const [gastos,setGastos] = useState([]);
  const [mostrarpregunta,setMostrarpregunta] = useState(true);

  const crearGasto =(gasto)=>{

    setGastos([
      ...gastos,
      gasto
    ])

    setRestante(restante-gasto.cantidad);
 
  }

  return (
    <div className="container">
      <header>
        <h1>Gasto semanal</h1>

         
      </header>
      <div className="contenido-principal contenido">

          { mostrarpregunta ? 
            (
              <Pregunta setMostrarpregunta={setMostrarpregunta} setPresupuesto={setPresupuesto} setRestante={setRestante} />
            )
            :
            (
              <div className="row">
                <div className="one-half column">
                  <Formulario crearGasto={crearGasto} presupuesto={presupuesto}/>
                </div>
 
              <div className="one-half column">
                  <Listado gastos={gastos} />
                                    <Total restante={restante} presupuesto={presupuesto} />

              </div>
         
              </div>
            )
          }
          </div>
    </div>

  );
}

export default App;
