"use client";

import React, { useState } from 'react';
import DiagramViewer from '../components/DiagramViewer';
import currentDiagram from '../diagrams/meatyprompts-current/diagram.json';
import targetDiagram from '../diagrams/meatyprompts-target/diagram.json';

const diagrams: Record<string, { name: string; diagram: any }> = {
  current: { name: 'Current', diagram: currentDiagram },
  target: { name: 'Target', diagram: targetDiagram },
};

export default function HomePage() {
  const [selected, setSelected] = useState<'current' | 'target'>('target');
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelected((e.target as HTMLSelectElement).value as 'current' | 'target');
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <label htmlFor="diagram" className="font-medium">
          Diagram:
        </label>
        <select
          id="diagram"
          value={selected}
          onChange={handleChange}
          className="border border-gray-300 rounded p-1 text-sm"
        >
          {Object.entries(diagrams).map(([key, { name }]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <DiagramViewer diagram={diagrams[selected].diagram as any} />
    </div>
  );
}