import { useState } from 'react';
import { evaluate } from 'mathjs';
import Plot from 'react-plotly.js';
import { Lightbulb } from 'lucide-react';
import MathInput from '../math/MathInput';
import { useMathValidation } from '../../hooks/useMathValidation';
import ResultsTable from '../math/ResultsTable';

export default function EulerMejorado() {
  // 1. Estados iniciales (Ecuación diferencial y parámetros)
  const { equation, errorMessage, setEquation } = useMathValidation("x + y");
  const [x0, setX0] = useState<number>(0);
  const [y0, setY0] = useState<number>(1);
  const [h, setH] = useState<number>(0.1); // Tamaño del paso
  const [xf, setXf] = useState<number>(1); // Valor final de x
  const [errorThreshold, setErrorThreshold] = useState<number>(4); // Decimales para la tabla

  // 2. Interfaz para los resultados de la tabla
  interface stepResult {
    x: number;
    y: number;
    k1: number; // Pendiente inicial
    y_pred: number; // Predicción (Euler simple)
    k2: number; // Pendiente en el punto futuro
    y_next: number; // Valor corregido (Euler Mejorado)
  }
  const [step, setStep] = useState<stepResult[]>([]);
  const [chartData, setChartData] = useState<{ x: number[], y: number[] }>({ x: [], y: [] });

  // 3. Definición de las columnas de la tabla
  const columns = [
    { header: 'i', key: 'i', render: (_: any, idx: number) => idx },
    { header: 'x', key: 'x', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'y', key: 'y', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'k₁ = f(x,y)', key: 'k1', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'y* (pred)', key: 'y_pred', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'k₂ = f(x+h, y*)', key: 'k2', render: (val: number) => val.toFixed(errorThreshold) },
    { header: 'y_next', key: 'y_next', render: (val: number) => val.toFixed(errorThreshold) }
  ];

  // 4. Lógica de Euler Mejorado
  const calculate = () => {
    try {
      let currentX = x0;
      let currentY = y0;
      const currentStepResult: stepResult[] = [];
      const plotX: number[] = [currentX];
      const plotY: number[] = [currentY];

      // Protegemos contra bucles infinitos si el usuario pone un h negativo o xf menor que x0
      if ((h > 0 && xf < x0) || (h < 0 && xf > x0) || h === 0) {
        alert("Parámetros inválidos: Revisa x₀, x_f y el paso h.");
        return;
      }

      // El bucle corre hasta que currentX alcance xf
      // Usamos una pequeña tolerancia (h/2) para evitar problemas de redondeo de coma flotante
      while ((h > 0 && currentX <= xf + h/2) || (h < 0 && currentX >= xf - h/2)) {
        
        // 1. Pendiente k1
        const k1 = evaluate(equation, { x: currentX, y: currentY });
        
        // 2. Euler Simple (Predicción)
        const y_pred = currentY + h * k1;
        
        // 3. Pendiente k2 (en el punto futuro)
        const k2 = evaluate(equation, { x: currentX + h, y: y_pred });
        
        // 4. Euler Mejorado (Corrección: Promedio de k1 y k2)
        const y_next = currentY + (h / 2) * (k1 + k2);

        currentStepResult.push({
          x: currentX,
          y: currentY,
          k1: k1,
          y_pred: y_pred,
          k2: k2,
          y_next: y_next
        });

        // Actualizamos para la siguiente vuelta
        currentX += h;
        currentY = y_next;

        // Guardamos para la gráfica
        if ((h > 0 && currentX <= xf + h/2) || (h < 0 && currentX >= xf - h/2)) {
          plotX.push(currentX);
          plotY.push(currentY);
        }
      }

      setStep(currentStepResult);
      setChartData({ x: plotX, y: plotY });

    } catch (error) {
      alert("Error in equation format. Ensure you use 'x' and 'y'.");
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto p-8 font-sans text-gray-900 bg-white">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Improved Euler Method</h1>
        <p className="mb-6 text-gray-700 leading-relaxed text-sm">
          Solve Ordinary Differential Equations (ODEs) using the Improved Euler method (Heun's method). 
          This method calculates a preliminary prediction using the standard Euler method and corrects it by averaging the slopes at the current and predicted points, resulting in a much more accurate approximation.
        </p>

        {/* Inputs */}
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

        {/* Graphic */}
        {chartData.x.length > 0 && (
          <div className="mt-8 border border-gray-200 rounded p-1 shadow-sm">
            <Plot
              data={[
                {
                  x: chartData.x,
                  y: chartData.y,
                  type: 'scatter',
                  mode: 'lines+markers', // Mostramos la línea y los puntos
                  name: 'Aproximación Numérica',
                  line: { color: '#2563eb', shape: 'spline' },
                  marker: { color: '#dc2626', size: 6 }
                }
              ]}
              layout={{ 
                title: { text:'Solución Aproximada (Trayectoria)', font: { family: 'sans-serif', size: 16 }},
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

      {/* Table */}
      <ResultsTable 
        data={step} 
        columns={columns} 
      />
    </>
  );
}