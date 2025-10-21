import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  Label,
} from "recharts";
import { useTranslation } from "react-i18next";
import { COLORS } from "../../dashboard.constant";
import { IDashboardPie } from "../../dashboard.types";

export default function DashboardPie({ data, height = 300 }: IDashboardPie) {
  const { t } = useTranslation();

  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={1}
            label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
          >
            {data?.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
            <Label value="" position="center" className="text-gray-400" />
          </Pie>

          <Tooltip
            contentStyle={{ fontSize: 13, borderRadius: 8 }}
            formatter={(v: any, _n: any, entry: any) => [
              `${v} (${entry?.payload?.percent})`,
              t(`categories.${entry?.payload?.name}`, entry?.payload?.name),
            ]}
          />

          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            iconType="circle"
            wrapperStyle={{ fontSize: 13 }}
            formatter={(value: string) => t(`categories.${value}`, value)}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
