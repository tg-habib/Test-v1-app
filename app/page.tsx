import { base44 } from '../lib/base44';

export default function Home() {
  return (
    <main className="min-h-screen p-24 text-center">
      <h1 className="text-4xl font-bold mb-4">Base44 Exported App</h1>
      <p className="text-gray-600 mb-8">Successfully connected to Base44!</p>
      
      <div className="bg-gray-100 p-8 rounded-xl inline-block text-left">
        <h2 className="text-xl font-semibold mb-2">Next Steps</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Check <code>.env</code> file to see your injected Base44 credentials</li>
          <li>Use <code>lib/base44.ts</code> to fetch data using the SDK</li>
        </ul>
      </div>
    </main>
  );
}