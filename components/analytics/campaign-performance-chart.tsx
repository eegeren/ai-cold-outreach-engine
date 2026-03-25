"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CampaignPerformanceChart({
  data,
}: {
  data: Array<{ name: string; sent: number; replies: number }>;
}) {
  return (
    <Card className="bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,248,246,0.98))]">
      <CardHeader>
        <CardTitle>Campaign performance</CardTitle>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.length ? data : [{ name: "No campaigns", sent: 0, replies: 0 }]}>
            <defs>
              <linearGradient id="sent" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#ec9a29" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#ec9a29" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="replies" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#217c58" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#217c58" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Area type="monotone" dataKey="sent" stroke="#ec9a29" fill="url(#sent)" />
            <Area type="monotone" dataKey="replies" stroke="#217c58" fill="url(#replies)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
