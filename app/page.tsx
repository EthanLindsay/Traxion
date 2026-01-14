"use client";

import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

export default function Home() {
  // This will error initially - that's expected
  // const users = useQuery(api.users.list);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🏁 Welcome to TRAXTION
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Motocross Track Management Platform
        </p>
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          ✓ Next.js 14 Setup Complete
          <br />
          ✓ Convex Backend Connected
          <br />
          ✓ Tailwind CSS Ready
          <br />✓ TypeScript Configured
        </div>
      </div>
    </main>
  );
}