import { Plus, X } from "lucide-react";
import { StatCard } from "./widgets/StatCard";
import { ProductList } from "./widgets/ProductList";
import { AlertCard } from "./widgets/AlertCard";
import { RevenueChart } from "./widgets/RevenueChart";
import { NotificationBanner } from "./widgets/NotificationBanner"; 

const widgetComponents = {
  stat: StatCard,
  table: ProductList,
  alert: AlertCard,
  chart: RevenueChart,
  banner: NotificationBanner,
};

export const AddWidget = ({
  slotId,
  content,
  onOpenModal,
  onRemoveContent,
}) => {
  if (content) {
    const WidgetComponent = widgetComponents[content.type];

    if (!WidgetComponent) {
      console.error(`Component for widget type ${content.type} not found!`);
      return (
        <div className="bg-red-100 rounded-lg flex items-center justify-center p-4 sm:p-6 md:p-10 h-full relative text-center text-sm sm:text-base">
          Widget Error: Type {content.type} not recognized.
          <button
            onClick={() => onRemoveContent(slotId)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 z-10 p-1 rounded-full bg-white bg-opacity-70 hover:bg-opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      );
    }

    return (
      <div className="h-full relative">
        <WidgetComponent data={content.data} />
        <button
          onClick={() => onRemoveContent(slotId)}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 z-10 p-1 rounded-full bg-white bg-opacity-70 hover:bg-opacity-100"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-lg flex flex-col items-center justify-center hover:border-green-300 transition-colors cursor-pointer group p-4 sm:p-6 md:p-10 h-full relative"
      onClick={() => onOpenModal(slotId)}
    >
      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 text-xs sm:text-sm text-[#20945C] group-hover:text-green-600 transition-colors">
        Add Widget
      </span>
      <div className="flex flex-col items-center space-y-1 sm:space-y-2">
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#20945C] rounded-full flex items-center justify-center group-hover:bg-green-600 transition-colors">
          <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>
      </div>
    </div>
  );
};
