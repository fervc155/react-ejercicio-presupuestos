import React, { useState } from 'react';
import Error from './error';
import { v4 as uuid } from 'uuid';
const Formulario = ({ presupuesto ,crearGasto}) => {


  const [gasto,setGasto] = useState({
    nombre:'',
    cantidad:''
  });

  const [error,setError] = useState(false);


  const actualizarGasto = (e)=>{


    setGasto({
      ...gasto,
      [e.target.name]:e.target.value
    });

    setError(false);

  }

  const submitGasto = e=>{
    e.preventDefault();

    for(let k in gasto){
      if(gasto[k].trim()==''){
        setError(`agrega un valor en ${k}`);
        return;
      }
    }

    if(gasto['cantidad']<1){
      setError('La cantidad debe ser positiva');
      return;
    }

    if(gasto['cantidad']>presupuesto){
      setError('La cantidad sobrepasa tu presupuesto');
      return;
    }

    gasto.id = uuid();

    crearGasto(gasto);

    setGasto({nombre:'',cantidad:''})

  }
 
    return (

      <form action="">
        <h2>Agrega tus gastos aqui</h2>
            <Error error={error} />

        <div className="campo">
          <label htmlFor="">Nombre gasto</label>
          <input value={gasto.nombre} defaultValue='' onChange={actualizarGasto} name="nombre" className="u-full-width" type="text"/>
        </div>
        <div className="campo">
          <label htmlFor="">Cantidad gasto</label>
          <input value={gasto.cantidad} defaultValue='0' onChange={actualizarGasto} name="cantidad" type="number" className="u-full-width" />
        </div>
        
        <button onClick={submitGasto} className="button-primary u-full-width">Agregar Gasto</button>
      </form>
        
    );
};

 

export default Formulario;
