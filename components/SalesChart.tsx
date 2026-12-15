import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } from "recharts";
import { useReducedMotion } from "motion/react";
import { money } from "@/lib/config";
import { useText } from "./common";
export default function SalesChart({ sales }: { sales: number[] }) {
  const reduce = useReducedMotion();
  const { lang, t } = useText();
  const label = t("Продажи", "Сатуу", "Sales");
  const data = sales.map((total, i) => ({ total, day: i ? String(i) : t("Старт", "Башталыш", "Start") }));
  return (
    <div style={{ height: 245, minWidth: 0 }}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart data={data} margin={{ top: 15, left: 0, right: 16 }}>
          <defs>
            <linearGradient id="sales" x2="0" y2="1">
              <stop stopColor="#315bff" stopOpacity=".72" />
              <stop offset="1" stopColor="#315bff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#ffffff1c" strokeDasharray="4 4" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} stroke="#a5adbd" fontSize={12} />
          <YAxis
            width={47}
            tickFormatter={(v) => (v >= 1000 ? v / 1000 + "k" : String(v))}
            tickLine={false}
            axisLine={false}
            stroke="#a5adbd"
            fontSize={12}
          />
          <Tooltip
            formatter={(v) => [money(Number(v), lang), label]}
            labelFormatter={(v) => (v === "0" ? v : "#" + v)}
            contentStyle={{ background: "#10131c", border: "1px solid #ffffff22", borderRadius: 10 }}
          />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#688dff"
            fill="url(#sales)"
            strokeWidth={3}
            dot={{ fill: "#315bff", r: 4 }}
            isAnimationActive={!reduce}
            animationDuration={450}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
