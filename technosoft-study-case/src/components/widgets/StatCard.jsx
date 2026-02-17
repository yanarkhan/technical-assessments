// src/components/widgets/StatCard.jsx
import { TrendingUp, ShoppingBag, DollarSign, Users } from "lucide-react";

const iconMap = {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Users,
};

export const StatCard = ({ data }) => {
  const IconComponent = iconMap[data.icon || "TrendingUp"];

  const valueColor = data.trend === "up" ? "text-green-600" : "text-red-500";
  const percentageColor =
    data.trend === "up" ? "text-green-600" : "text-red-500";

  return (
    <div className="bg-white rounded-lg p-5 shadow flex flex-col h-full relative">
      <div className="flex items-center mb-3">
        {IconComponent && (
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
            <IconComponent className="w-5 h-5 text-gray-600" />
          </div>
        )}
        <h3 className="text-gray-500 text-sm font-medium">{data.title}</h3>
      </div>
      <div className="flex items-baseline mb-2">
        <p className="text-2xl font-bold text-gray-900 mr-2">{data.value}</p>
        <span className={`${percentageColor} text-sm font-semibold`}>
          {data.percentage}
        </span>
      </div>
      <p className="text-xs text-gray-500">{data.period}</p>
    </div>
  );
};
