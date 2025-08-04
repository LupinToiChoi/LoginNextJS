'use client'

import EffectDemo from './components/EffectDemo';
import RefCallbackDemo from './components/RefCallbackDemo';
import ContextDemo from './components/ContextDemo';
import { ThemeProvider } from './contexts/ThemeContext';
import { ReducerDemo } from './components/ReducerDemo';

export default function Page() {
  return (
    <ThemeProvider>
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-8"> Demo</h1>

        <div className="space-y-8">
          <div className="border rounded-lg shadow">
            <EffectDemo />
          </div>
          <div className="border rounded-lg shadow">
            <RefCallbackDemo />
          </div>

          <div className="border rounded-lg shadow">
            <ContextDemo />
          </div>
          <div>
            <ReducerDemo />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}