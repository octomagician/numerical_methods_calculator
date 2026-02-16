{/*Receives iteration results and draws them*/}

import React from 'react';

interface Column {
  header: string;
  key: string;
  render?: (val: any, index: number) => React.ReactNode;
}

interface ResultsTableProps {
  data: any[];
  columns: Column[];
}

export default function ResultsTable({ data, columns }: ResultsTableProps) {
  if (data.length === 0) return null;

  return (
    <div className="overflow-x-auto border border-gray-300 rounded-sm mt-8 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-300">
            {columns.map((col, idx) => (
              <th key={idx} className="p-3 font-serif italic text-gray-700 font-medium border-r border-gray-200 text-center">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-gray-200 hover:bg-gray-50 text-sm">
              {columns.map((col, colIdx) => (
                <td key={colIdx} className="p-3 border-r border-gray-200 text-center text-gray-500">
                  {col.render ? col.render(row[col.key], rowIndex) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}