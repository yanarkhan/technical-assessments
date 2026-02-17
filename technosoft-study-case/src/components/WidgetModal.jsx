import { X, Search, Plus } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { useEffect, useState } from "react";
import { widgetOptions as allWidgetOptions } from "../data/dummyData";

export const WidgetModal = ({
  isOpen,
  onClose,
  onAddWidget,
  currentSlotId,
}) => {
  if (!isOpen) return null;

  const [searchTerm, setSearchTerm] = useState("");
  const filteredWidgetOptions = allWidgetOptions.filter(
    (widget) =>
      widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      widget.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 sm:p-8 shadow-2xl w-full max-w-sm sm:max-w-xl md:max-w-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Header Modal */}
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            Pilih Widget yang ingin kamu tampilkan
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4 sm:mb-6">
          <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="text"
            placeholder="Cari widget"
            className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 placeholder-gray-400 text-gray-700 text-sm sm:text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Widget Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-h-[calc(90vh-16rem)] overflow-y-auto pr-2">
          {filteredWidgetOptions.map((widget) => {
            const IconComponent = LucideIcons[widget.icon];
            return (
              <div
                key={widget.id}
                className="border border-gray-200 rounded-lg p-4 sm:p-5 flex flex-col cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start mb-3 sm:mb-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3 sm:mr-4">
                    {IconComponent && (
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#20945C]" />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base sm:text-lg font-semibold text[#000000] leading-tight mb-0.5 sm:mb-1">
                      {widget.name}
                    </h3>
                    <p className="text-xs sm:text-sm text[#000000] leading-snug">
                      {widget.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onAddWidget(widget, currentSlotId)}
                  className="mt-auto px-3 py-1.5 sm:px-4 sm:py-2 bg-[#F8F8F9] text-[#8C8D8C] rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm font-medium self-end"
                >
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C8D8C]" />
                  <span>Tambahkan</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};