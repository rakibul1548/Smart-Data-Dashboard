interface Props {
  analysis: any;
}

export default function Insights({ analysis }: Props) {
  if (!analysis) return null;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">AI-Powered Insights</h2>
      <ul className="list-disc pl-5">
        <li>Trend: {analysis.trend}% change in average values.</li>
        <li>Outliers: {analysis.outliers.length} detected (e.g., high values).</li>
        <li>Recommendation: {analysis.recommendation}</li>
      </ul>
    </div>
  );
}