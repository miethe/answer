import './globals.css';
import React from 'react';

export const metadata = {
  title: 'MeatyPrompts Architecture Viewer',
  description: 'Navigate the architecture of the MeatyPrompts platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="shadow bg-white px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold">MeatyPrompts Architecture Viewer</h1>
          <nav className="space-x-4 text-sm">
            <a href="/" className="text-blue-600 hover:underline">
              Home
            </a>
            <a href="/docs" className="text-blue-600 hover:underline">
              Docs
            </a>
          </nav>
        </header>
        <main className="p-4 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}