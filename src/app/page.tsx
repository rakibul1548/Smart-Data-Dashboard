// app/page.tsx
'use client';

import { useState } from "react";
import DataInput from "@/components/DataInput";
import Visualizations from "@/components/Visualizations";
import Insights from "@/components/Insights";

export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleDataLoaded = async (loadedData: any[]) => {
    setData(loadedData);

    try {
      // Call server-side analysis API
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: loadedData }),
      });

      if (!res.ok) {
        throw new Error("Failed to analyze data");
      }

      const result = await res.json();
      setAnalysis(result);
    } catch (error) {
      console.error("Error analyzing data:", error);
    }
  };

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Smart Data Insights Dashboard</h1>

      <DataInput onDataLoaded={handleDataLoaded} />

      {data.length > 0 && (
        <>
          <Visualizations data={data} analysis={analysis} />
          <Insights analysis={analysis} />
        </>
      )}
    </main>
  );
}
