import { useState } from 'react';
import { evaluate } from 'mathjs';
import Plot from 'react-plotly.js';
import { Lightbulb } from 'lucide-react';
import MathInput from '../math/MathInput';
import { useMathValidation } from '../../hooks/useMathValidation';
import ResultsTable from '../math/ResultsTable';

export default function RungeKutta() {
  const { equation, errorMessage, setEquation } = useMathValidation("x + y");
  const [x0, setX0] = useState<number>(0);
  const [y0, setY0] = useState<number>(1);
  const [h, setH] = useState<number>(0.1);
  const [xf, setXf] = useState<number>(1);
  const [errorThreshold, setErrorThreshold] = useState<number>(4);

  interface stepResult {
    i: number;
    x: number;
    y: number;
    k1: number;
    k2: number;
    k3: number;
    k4: number;
    y_next: number;
  }
  const [step, setStep] = useState<stepResult[]>([]);
  const [chartData, setChartData] = useState<{ x: number[], y: number[] }>({ x: [], y: [] });

  // Agregamos las 4 k a las columnas de la tabla
  const columns = [
    { header: 'i', key: 'i', render: (_: any, idx: number) => idx },
    { header: 'x', key: 'x', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'y', key: 'y', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'k₁', key: 'k1', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'k₂', key: 'k2', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'k₃', key: 'k3', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'k₄', key: 'k4', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'y_next', key: 'y_next', render: (val: number) => val.toFixed(errorThreshold) }
  ];

  const calculate = () => {
    try {
      let currentX = x0;
      let currentY = y0;
      const currentStepResult: stepResult[] = [];
      const plotX: number[] = [currentX];
      const plotY: number[] = [currentY];
      let iteration = 0;

      if ((h > 0 && xf < x0) || (h < 0 && xf > x0) || h === 0) {
        alert("Parámetros inválidos: Revisa x₀, x_f y el paso h.");
        return;
      }

      while ((h > 0 && currentX <= xf + h/2) || (h < 0 && currentX >= xf - h/2)) {
        
        // 1. Calculamos las 4 pendientes (k1, k2, k3, k4)
        const k1 = evaluate(equation, { x: currentX, y: currentY });
        const k2 = evaluate(equation, { x: currentX + h / 2, y: currentY + (h / 2) * k1 });
        const k3 = evaluate(equation, { x: currentX + h / 2, y: currentY + (h / 2) * k2 });
        const k4 = evaluate(equation, { x: currentX + h, y: currentY + h * k3 });
        
        // 2. Calculamos el siguiente valor de y (Promedio ponderado)
        const y_next = currentY + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);

        currentStepResult.push({
          i: iteration,
          x: currentX,
          y: currentY,
          k1: k1,
          k2: k2,
          k3: k3,
          k4: k4,
          y_next: y_next
        });

        currentX += h;
        currentY = y_next;
        iteration++;

        if ((h > 0 && currentX <= xf + h/2) || (h < 0 && currentX >= xf - h/2)) {
          plotX.push(currentX);
          plotY.push(currentY);
        }
      }

      setStep(currentStepResult);
      setChartData({ x: plotX, y: plotY });

    } catch (error) {
      alert("Error en el formato de la ecuación. Asegúrate de usar 'x' e 'y'.");
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto p-8 font-sans text-gray-900 bg-white">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Runge-Kutta Calculator (RK4)</h1>
        <p className="mb-6 text-gray-700 leading-relaxed text-sm">
          Solve Ordinary Differential Equations (ODEs) using the 4th Order Runge-Kutta method.
          This method achieves high accuracy by evaluating the slope at four different points within each step and taking a weighted average, making it superior to standard Euler methods.
        </p>

        <MathInput 
          label="y' = f(x,y)" 
          italicLabel={true}
          value={equation} 
          onChange={setEquation} 
          error={errorMessage}
          placeholder="e.g. x + y"
        />

        <div className="flex gap-4 flex-wrap">
          <MathInput 
            label="x₀"
            explanation="Initial x" 
            italicLabel={true}
            type="number"
            value={x0} 
            onChange={(val) => setX0(Number(val))} 
          />
          <MathInput 
            label="y₀"
            explanation="Initial y" 
            italicLabel={true}
            type="number"
            value={y0} 
            onChange={(val) => setY0(Number(val))} 
          />
        </div>

        <div className="flex gap-4 flex-wrap">
          <MathInput 
            label="h"
            explanation="Step size" 
            italicLabel={true}
            type="number"
            value={h} 
            onChange={(val) => setH(Number(val))} 
          />
          <MathInput 
            label="x_f"
            explanation="Target x" 
            italicLabel={true}
            type="number"
            value={xf} 
            onChange={(val) => setXf(Number(val))} 
          />
        </div>

        <MathInput 
          label="e"
          explanation="Decimals to show"
          italicLabel={false}
          type="number"
          value={errorThreshold} 
          onChange={(e) => setErrorThreshold(Number(e))}
        />

        <button onClick={calculate}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 
          font-semibold py-1.5 px-4 border border-gray-300 rounded 
          shadow-sm inline-flex items-center gap-2 transition-colors mb-8">
          <Lightbulb size={18} className="text-gray-600" /> Calculate Path
        </button>

        {chartData.x.length > 0 && (
          <div className="mt-8 border border-gray-200 rounded p-1 shadow-sm">
            <Plot
              data={[
                {
                  x: chartData.x,
                  y: chartData.y,
                  type: 'scatter',
                  mode: 'lines+markers',
                  name: 'RK4 Approximation',
                  line: { color: '#16a34a', shape: 'spline' }, // Color verde para diferenciarlo
                  marker: { color: '#047857', size: 6 }
                }
              ]}
              layout={{ 
                title: { text:'Solución Aproximada (RK4)', font: { family: 'sans-serif', size: 16 }},
                xaxis: { title: { text:'x' }},
                yaxis: { title: { text:'y' }},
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
      </div>

      <ResultsTable 
        data={step} 
        columns={columns} 
      />
    </>
  );
}