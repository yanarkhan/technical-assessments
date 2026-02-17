import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
export const RevenueChart = ({ data }) => {
  const years = Object.keys(data[0]).filter((key) => key !== "name");
  const colors = [
    "#8884d8",
    "#82ca9d",
    "#ffc658",
    "#ff7300",
    "#d0ed57",
    "#a4de6c",
  ];

  return (
    <div className="bg-white rounded-lg p-5 shadow h-full relative">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Products</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e0e0e0"
          />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={{ stroke: "#e0e0e0" }}
          />
          <YAxis tickLine={false} axisLine={{ stroke: "#e0e0e0" }} />
          <Tooltip />
          <Legend wrapperStyle={{ paddingTop: "20px" }} />
          {years.map((year, index) => (
            <Line
              key={year}
              type="monotone"
              dataKey={year}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
