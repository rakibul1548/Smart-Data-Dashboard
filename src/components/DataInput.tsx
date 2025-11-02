"use client";

import { useState } from "react";
import Papa from "papaparse";
import axios from "axios";

interface Props {
  onDataLoaded: (data: any[]) => void;
}

export default function DataInput({ onDataLoaded }: Props) {
  const [apiUrl, setApiUrl] = useState("");
  const [manualInput, setManualInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileType = file.name.split(".").pop()?.toLowerCase();
    setError(null);

    if (fileType === "csv") {
      Papa.parse(file, {
        header: true,
        complete: (results) => onDataLoaded(results.data as any[]),
        error: (err) => setError(`Parse error: ${err.message}`),
      });
    } else if (fileType === "json") {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target?.result as string);
          onDataLoaded(Array.isArray(parsed) ? parsed : [parsed]);
        } catch {
          setError("Invalid JSON file.");
        }
      };
      reader.readAsText(file);
    } else {
      setError("Please upload a .csv or .json file.");
    }
  };

  const handleApiFetch = async () => {
    if (!apiUrl) {
      setError("Please enter a valid API URL.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(apiUrl);
      onDataLoaded(Array.isArray(res.data) ? res.data : [res.data]);
    } catch (err) {
      setError("Failed to fetch API data.");
      console.error("API fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleManualInput = () => {
    setError(null);
    try {
      const parsed = JSON.parse(manualInput);
      onDataLoaded(Array.isArray(parsed) ? parsed : [parsed]);
    } catch {
      setError("Invalid JSON input.");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* File Upload */}
      <div>
        <label className="block mb-2 font-medium">File Upload (CSV/JSON)</label>
        <input
          type="file"
          accept=".csv,.json"
          onChange={handleFileUpload}
          className="border border-gray-600 bg-gray-800 text-white p-2 w-full rounded"
        />
      </div>

      {/* API Fetch */}
      <div>
        <label className="block mb-2 font-medium">API URL</label>
        <input
          type="text"
          value={apiUrl}
          onChange={(e) => setApiUrl(e.target.value)}
          placeholder="https://example.com/data"
          className="border border-gray-600 bg-gray-800 text-white p-2 w-full rounded"
        />
        <button
          onClick={handleApiFetch}
          disabled={loading}
          className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full transition-all"
        >
          {loading ? "Fetching..." : "Fetch Data"}
        </button>
      </div>

      {/* Manual Input */}
      <div>
        <label className="block mb-2 font-medium">Manual JSON Input</label>
        <textarea
          value={manualInput}
          onChange={(e) => setManualInput(e.target.value)}
          placeholder='[{"name": "John", "age": 25}]'
          className="border border-gray-600 bg-gray-800 text-white p-2 w-full h-28 rounded"
        />
        <button
          onClick={handleManualInput}
          className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full transition-all"
        >
          Load Data
        </button>
      </div>

      {error && (
        <div className="col-span-3 text-red-400 font-medium mt-2">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
}
