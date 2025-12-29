"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FILTERS } from "@/lib/filters";

export type Mode = "single" | "strip";

export default function Controls({
  mode,
  setMode,
  filter,
  setFilter,
  onCapture,
}: {
  mode: Mode;
  setMode: (m: Mode) => void;
  filter: string;
  setFilter: (f: string) => void;
  onCapture: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as Mode)}>
        <TabsList>
          <TabsTrigger value="single">Single</TabsTrigger>
          <TabsTrigger value="strip">Strip</TabsTrigger>
        </TabsList>
      </Tabs>

      <select
        className="bg-black border rounded px-3 py-1"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        {Object.keys(FILTERS).map((f) => (
          <option key={f}>{f}</option>
        ))}
      </select>

      <Button
        onClick={onCapture}
        className="rounded-full h-16 w-16 text-xl"
      >
        ●
      </Button>
    </div>
  );
}
