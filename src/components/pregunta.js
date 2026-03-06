import  { Fragment,useState } from 'react';
import Error from './error';
const Pregunta = ({setPresupuesto,setRestante,setMostrarpregunta} ) => {

  const [cantidad,setCantidad] = useState(0);
  const [error,setError] = useState(false);
  const leerCantidad = (e)=>{

      setCantidad(parseInt(e.target.value)) 
 

  }

  const presupuestar = (e)=>{
    e.preventDefault();
    if(cantidad  < 1 || isNaN(cantidad)){
      setError('Debes tener un presupuesto positivo')
      return;
    }

    setPresupuesto(cantidad);
    setRestante(cantidad);
    setMostrarpregunta(false);
  }
    return (
        <Fragment>

        <Error error={error} />
           <form action="">
              <input type="number" onChange={leerCantidad} className="u-full-width" placeholder="coloca tu presupuesto" name="" id=""/>
              

              <button onClick={presupuestar} className="button-primary u-full-width">Definir presupuesto</button>

               </form>
        </Fragment>
    );
};
 
export default Pregunta;
