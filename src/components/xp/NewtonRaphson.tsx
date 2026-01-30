import { useState } from 'react';
import { evaluate, derivative } from 'mathjs';
import  Plot  from 'react-plotly.js';

export default function NewtonRaphson() {
  const [equation, setEquation] = useState<string>("x^10 - 1");
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);
  const handleEquationChange = (valor: string) => {
    const regex = /^[x0-9+\-*/^().\s|a-z]+$/i;
    if (valor === "" || regex.test(valor)) {
      setEquation(valor);
      setErrorMensaje(null);
    } else {
      setErrorMensaje("Only use 'x', numbers and/or operators (+, -, *, /, ^)");
    }
  };
  
  const [initialValue, setInitialValue] = useState<number>(0.5);
  const [result, setResult] = useState<number | null>(null);
  const [iterations, setIterations] = useState<number>(5);
  const [errorThreshold, setErrorThreshold] = useState<number>(6);
  interface stepResult {
    x: number;
    fx: number;
    dfx: number;
  }
  const [step, setStep] = useState<stepResult[]>([]);
  const [chartData, setChartData] = useState<{x: number[], y: number[]}>({x: [], y: []});

  const calculate = () => {
    try {
      let x = initialValue;
      const currentStepResult: stepResult[] = [];
      const tolerance = Math.pow(10, -errorThreshold);

      for (let i = 0; i < iterations; i++) {
        const fx = evaluate(equation, { x });
        const dfx = derivative(equation, 'x').evaluate({ x });

        if (dfx === 0) break;
        
        currentStepResult.push({ x, fx, dfx });
        const nextX = x - fx / dfx;

        if (Math.abs(nextX - x) < tolerance) {
        currentStepResult.push({ 
          x: nextX, 
          fx: evaluate(equation, { x: nextX }), 
          dfx: derivative(equation, 'x').evaluate({ x: nextX }) 
        });
        x = nextX;
        break; 
      }
      x = nextX;
      }
      
      setResult(x);
      setStep(currentStepResult);

      const xValues: number[] = [];
      const yValues: number[] = [];
      for (let val = x - 5; val <= x + 5; val += 0.1) {
        xValues.push(val);
        yValues.push(evaluate(equation, { x: val }));
      }
      setChartData({ x: xValues, y: yValues });

    } catch (error) {
      alert("Error in equation format.");
    }
  };

  return (
    <>
      <div style={{ padding: '20px' }}>
        <h2>Newton-Raphson Calculator</h2>
        <p>Find out the root of a non-linear equation.
          The Newton-Raphson is one of the fastest methods of finding roots of equations.
          This method requires only one initial guess and thus belongs to the open bracket category. The initial guess needs to be near the solution otherwise the method may not converge.
          This method requires the analytical derivative of the function. We can also approximate the derivative of the function with numerical calculation but the results will be inferior.
          </p>

        
        <div className="form-group">
          <label>f(x): </label>
          <input 
            type="text" 
            value={equation} 
            onChange={(e) => handleEquationChange(e.target.value)} 
            placeholder="e.g. x^2 - 4"
            style={{ borderColor: errorMensaje ? 'red' : 'initial' }}
          />
          {errorMensaje && <p style={{ color: 'red', fontSize: '12px' }}>{errorMensaje}</p>}
        </div>

        <div className="form-group">
          <label>Initial value (x₀): </label>
          <input 
            type="number" 
            value={initialValue} 
            onChange={(e) => setInitialValue(Number(e.target.value))} 
          />
        </div>

        <div className="form-group">
          <label>Amount of iterations: </label>
          <input 
            type="number" 
            value={iterations} 
            onChange={(e) => setIterations(Number(e.target.value))} 
          />
        </div>

        <div className="form-group">
          <label>Error threshold: </label>
          <input 
            type="number" 
            value={errorThreshold} 
            onChange={(e) => setErrorThreshold(Number(e.target.value))} 
          />
        </div>

        <button onClick={calculate}>Solution</button>

        {chartData.x.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <Plot
              data={[
                {
                  x: chartData.x,
                  y: chartData.y,
                  type: 'scatter',
                  mode: 'lines',
                  name: 'f(x)',
                  line: { color: 'blue' }
                },
                {
                  x: step.map(s => s.x),
                  y: step.map(s => s.fx),
                  type: 'scatter',
                  mode: 'markers',
                  name: 'Iterations',
                  marker: { color: 'red', size: 10 }
                }
              ]}
              layout={{ 
                title: { text:'Function and root'},
                xaxis: { title: { text:'x' }},
                yaxis: { title: { text:'f(x)' }},
                autosize: true 
              }}
              style={{ width: "100%", height: "400px" }}
            />
          </div>
        )}

        {result !== null && step.length < iterations && (
          <div style={{ color: 'green', fontWeight: 'bold', marginTop: '10px' }}>
            ✅ Reached on iteration {step.length}.
          </div>
        )}

        {result !== null && step.length >= iterations && (
          <div style={{ color: 'orange', marginTop: '10px' }}>
            ⚠️ Reached stablished iteration without real convergence.
          </div>
        )}

        {result !== null && (
          <div className="result">
            <h3>More close root of equation: {result.toFixed(errorThreshold)}</h3>
          </div>
        )}
      </div>

      <table className="history"> 
        <h4>Iterations:</h4>
        <tr>
          <th>i</th>
          <th>x</th>
          <th>fx</th>
          <th>dfx</th>
        </tr>
        {step.map((valor, index) => (
          <tr key={index}>
            <td>{index}</td>
            <td>{valor.x.toFixed(errorThreshold)}</td>
            <td>{valor.fx}</td>
            <td>{valor.dfx}</td>
          </tr>
        ))}
      </table>
    </>
  );
}