import { Link } from 'react-router-dom';
import { useState } from 'react';
import { evaluate, derivative } from 'mathjs';

function NewtonRaphson() {
    // 1. Define State
  const [equation, setEquation] = useState<string>("x^2 - 4");
  const [initialValue, setInitialValue] = useState<number>(0);
  const [result, setResult] = useState<number | null>(null);
  const [iteraciones, setIteraciones] = useState<number>(5);
  const [pasos, setPasos] = useState<number[]>([]);

  // 2. The Logic Function
  const calculate = () => {
    try {
      let x = initialValue;
      const resultadoPaso: number[] = [];

      for (let i = 0; i < iteraciones; i++) {
        resultadoPaso.push(x);
        // f(x)
        const fx = evaluate(equation, { x });
        // f'(x)
        const dfx = derivative(equation, 'x').evaluate({ x });

        if (dfx === 0) break; // Avoid division by zero
        
        x = x - fx / dfx;
      }
      
      setResult(x);
      setPasos(resultadoPaso);
    } catch (error) {
      alert("Error in equation format. Use 'x' as variable.");
    }
  };

  return (
    <>
<div style={{ padding: '20px' }}>
      <h2>Newton-Raphson Calculator</h2>
      <p>Esta fórmula es para localizar raíces. "Sacar la raíz" de una función 
        significa encontrar el valor de x que hace que la función sea igual a 
        cero f(x) = 0. Entonces, dada la función que nos den, queremos saber 
        qué número debe valer x para que salga 0.
        </p>

      
      <div className="form-group">
        <label>f(x): </label>
        <input 
          type="text" 
          value={equation} 
          onChange={(e) => setEquation(e.target.value)} 
          placeholder="e.g. x^2 - 4"
        />
      </div>

      <div className="form-group">
        <label>Valor inicial (x₀): </label>
        <input 
          type="number" 
          value={initialValue} 
          onChange={(e) => setInitialValue(Number(e.target.value))} 
        />
      </div>

      <div className="form-group">
        <label>Cantidad de iteraciones: </label>
        <input 
          type="number" 
          value={iteraciones} 
          onChange={(e) => setIteraciones(Number(e.target.value))} 
        />
      </div>

      <button onClick={calculate}>Calcular la raíz</button>

      {result !== null && (
        <div className="result">
          <h3>Raíz aprox: {result.toFixed(6)}</h3>
        </div>
      )}
    </div>

    <div className="historial">
      <h4>Iteraciones:</h4>
      {pasos.map((valor, index) => (
        <p key={index}>Iteración {index}: x = {valor.toFixed(6)}</p>
      ))}
    </div>

        <Link to="/">
            <button>Home</button>
        </Link>
    </>
  );
}

export default NewtonRaphson;