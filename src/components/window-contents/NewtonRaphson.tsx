import { useState } from 'react';
import { evaluate, derivative } from 'mathjs';
import  Plot  from 'react-plotly.js';
import { Lightbulb } from 'lucide-react';

export default function NewtonRaphson() {
  const [equation, setEquation] = useState<string>("x^10 - 1");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const handleEquationChange = (valor: string) => {
    const regex = /^[x0-9+\-*/^().\s|a-z]+$/i;
    if (valor === "" || regex.test(valor)) {
      setEquation(valor);
      setErrorMessage(null);
    } else {
      setErrorMessage("Only use 'x', numbers and/or operators (+, -, *, /, ^)");
    }
  };
  
  const [initialValue, setInitialValue] = useState<number>(0.5);
  const [result, setResult] = useState<number | null>(null);
  const [iterations, setIterations] = useState<number>(50);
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
      for (let val = x - 2; val <= x + 2; val += 0.1) {
        xValues.push(val);
        yValues.push(evaluate(equation, { x: val }));
      }
      setChartData({ x: xValues, y: yValues });

    } catch (error) {
      alert("Error in equation format.");
    }
  };

  {/* Return ---------------------------------------- */}

  return (
    <>
      <div className="max-w-4xl mx-auto p-8 font-sans text-gray-900 bg-white">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Newton-Raphson Calculator</h1>
        <p className="mb-6 text-gray-700 leading-relaxed text-sm">Find out the root of a non-linear equation.
          The Newton-Raphson is one of the fastest methods of finding roots of equations.
          This method requires only one initial guess and thus belongs to the open bracket category. The initial guess needs to be near the solution otherwise the method may not converge.
          This method requires the analytical derivative of the function. We can also approximate the derivative of the function with numerical calculation but the results will be inferior.
          </p>

        
        <div className="flex items-center gap-2 mb-6 text-lg">
          <span className="font-serif italic">y = f(x) = </span>
          <div className="relative">
              <input 
                type="text" 
                value={equation} 
                onChange={(e) => handleEquationChange(e.target.value)} 
                placeholder="e.g. x^2 - 4"
                className={`border rounded px-3 py-1 font-serif text-gray-800 
                  focus:outline-none focus:ring-1 focus:ring-gray-400 w-64 shadow-sm 
                  ${errorMessage ? 'border-red-500' : 'border-gray-300'}`}
              />
            {errorMessage && <p className="absolute text-red-500 text-xs top-full mt-1 w-64">{errorMessage}</p>}
          </div>
        </div>

        <div className="flex flex-wrap gap-8 items-end mb-6">
          <div className="flex items-center gap-2">
            <label className="text-gray-800">Initial value <span className="font-serif italic">x₀</span> = </label>
            <input 
              type="number" 
              value={initialValue} 
              onChange={(e) => setInitialValue(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 w-24 
              focus:outline-none focus:border-gray-500 text-center 
              shadow-sm"
            />
          </div>
          
        </div>

        <div className="flex flex-wrap gap-8 items-end mb-6">
          <div className="flex items-center gap-2">
            <label className="text-gray-800">Amount of iterations = </label>
            <input 
              type="number" 
              value={iterations} 
              onChange={(e) => setIterations(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 w-24 
              focus:outline-none focus:border-gray-500 text-center 
              shadow-sm" 
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-8 items-end mb-6">
          <div className="flex items-center gap-2">
            <label>Error threshold: </label>
            <input 
              type="number" 
              value={errorThreshold} 
              onChange={(e) => setErrorThreshold(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 w-24 
              focus:outline-none focus:border-gray-500 text-center 
              shadow-sm"  
            />
          </div>
        </div>

        

        <button onClick={calculate}
        className="bg-gray-100 hover:bg-gray-200 text-gray-800 
        font-semibold py-1.5 px-4 border border-gray-300 rounded 
        shadow-sm inline-flex items-center gap-2 transition-colors">
          <Lightbulb size={18} className="text-gray-600" />Solution
        </button>

      {/* Graphic ---------------------------------------- */}

        {chartData.x.length > 0 && (
          <div className="mt-8 border border-gray-200 rounded p-1 shadow-sm">
            <Plot
              data={[
                {
                  x: chartData.x,
                  y: chartData.y,
                  type: 'scatter',
                  mode: 'lines',
                  name: 'f(x)',
                  line: { color: '#2563eb' }
                },
                {
                  x: step.map(s => s.x),
                  y: step.map(s => s.fx),
                  type: 'scatter',
                  mode: 'markers',
                  name: 'Iterations',
                  marker: { color: '#dc2626', size: 8 }
                }
              ]}
              layout={{ 
                title: { text:'Function and root', font: { family: 'sans-serif', size: 16 }},
                xaxis: { title: { text:'x' }},
                yaxis: { title: { text:'f(x)' }},
                autosize: true,
                margin: { t: 40, r: 20, l: 50, b: 40 },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)'
              }}
              style={{ width: "100%", height: "400px" }}
              useResizeHandler={true}
            />
          </div>
        )}

      {/* Results section ---------------------------------------- */}

        {result !== null && step.length < iterations && (
          <p className="text-green-700 bg-green-50 p-2 rounded border border-green-200 inline-block">
            ✅ Reached on iteration :
            <span className="font-mono font-bold"> {step.length}</span>
          </p>
        )}

        {result !== null && step.length >= iterations && (
          <p className="text-orange-700 bg-orange-50 p-2 rounded border border-orange-200 inline-block">
            ⚠️ Reached stablished iteration without real convergence.
          </p>
        )}

        {result !== null && (
          <p className="text-green-700 bg-green-50 p-2 rounded border border-green-200 inline-block">
            More close root of equation: {result.toFixed(errorThreshold)}
          </p>
        )}
      </div>

      {/* Table ---------------------------------------- */}

      <div className="overflow-x-auto border border-gray-300 rounded-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-300">
              <th className="p-3 font-serif italic text-gray-700 font-medium border-r border-gray-200 w-16 text-center">
                i</th>
              <th className="p-3 font-serif italic text-gray-700 font-medium border-r border-gray-200 w-16 text-center">
                x</th>
              <th className="p-3 font-serif italic text-gray-700 font-medium border-r border-gray-200 w-16 text-center">
                fx</th>
              <th className="p-3 font-serif italic text-gray-700 font-medium border-r border-gray-200 w-16 text-center">
                dfx</th>
            </tr>
          </thead>
          <tbody>
            {step.map((valor, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50 text-sm">
                <td className="p-3 border-r border-gray-200 text-center text-gray-500">
                  {index + 1}</td>
                <td className="p-3 border-r border-gray-200 text-center text-gray-500">
                  {valor.x.toFixed(errorThreshold)}</td>
                <td className="p-3 border-r border-gray-200 text-center text-gray-500">
                  {valor.fx}</td>
                <td className="p-3 border-r border-gray-200 text-center text-gray-500">
                  {valor.dfx}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}