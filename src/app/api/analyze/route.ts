import { NextRequest, NextResponse } from "next/server";
import _ from "lodash";
import math from "mathjs";

export async function POST(req: NextRequest) {
  const { data } = await req.json();
  
  if (!Array.isArray(data)) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  // Assume data is array of objects with 'value' key
  const values = data.map((item) => item.value || 0).filter((v) => !isNaN(v));

  const mean = math.mean(values);
  const std = math.std(values);
  const trend = ((values[values.length - 1] - values[0]) / values[0]) * 100 || 0;
  const outliers = values.filter((v) => Math.abs(v - mean) > 2 * std);

  // Mock AI recommendation (replace with xAI API call: fetch('https://api.x.ai/...', { ... }))
  const recommendation = trend > 0 ? "Consider scaling up operations." : "Investigate potential issues.";

  return NextResponse.json({ mean, std, trend, outliers, recommendation });
}