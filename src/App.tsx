import { useState, FormEvent } from 'react';
import './App.css';

import logoImg from './assets/petroleum.png';

interface InfoProps{
  title: string;
  gasolina: string | number;
  alcool: string | number;
}

function App() {
  const [inputAlcool, setInputAlcool] = useState("");
  const [inputGasolina, setInputGasolina] = useState("");
  const [info, setInfo] = useState<InfoProps>();

  function calcular(e: FormEvent){
    e.preventDefault();
    const alcool = parseFloat(inputAlcool);
    const gasolina = parseFloat(inputGasolina);

    if(alcool && gasolina){
      if(alcool / gasolina < 0.7){
        setInfo({
          title: "Vale a pena abastecer com álcool!",
          gasolina: formatarMoeda(gasolina),
          alcool: formatarMoeda(alcool)
          });
        } else {
          setInfo({
          title: "Vale a pena abastecer com gasolina!",
          gasolina: formatarMoeda(gasolina),
          alcool: formatarMoeda(alcool)
        })
      }
    }
  }

  function formatarMoeda(value: number){
    const valorFormatado = value.toLocaleString("pt-br",
    {
      style: "currency",
      currency: "BRL" 
    });

    return valorFormatado;

  
  }

  return (
    <div>
    <main className='container'>
      <img className='logo' src={logoImg} alt="Logo da calculadora" />
      <h1 className="title">Qual a melhor opção?</h1>
      <form action="" className='form' onSubmit={calcular}>
        <label htmlFor="alcool">Álcool (preço por litro):</label>
        <input 
          id="alcool"
          type="number" 
          className="input"
          placeholder='5.80'
          min="0"
          step="0.01" 
          required
          value={inputAlcool}
          onChange={e => setInputAlcool(e.target.value)}
        />
        <label htmlFor="gasolina">Gasolina (preço por litro):</label>
        <input 
          id="gasolina"
          type="number" 
          className='input'
          placeholder='5.80'
          min="0"
          step="0.01" 
          required
          value={inputGasolina}
          onChange={e => setInputGasolina(e.target.value)}
        />
        <button type="submit" className="button">Calcular</button>
      </form>
      {info && Object.keys(info).length > 0 && (
        <section className='result'>
          <h2 className='result-title'> {info.title} </h2>
  
          <span>Álcool { info.alcool }</span>
          <span>Gasolina { info.gasolina }</span>
        </section>
      )}
    </main>
  </div>
  )
}

export default App
