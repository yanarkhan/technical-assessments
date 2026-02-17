import { BellRing } from "lucide-react";

export const AlertCard = ({ data }) => {
  return (
    <div className="bg-white rounded-lg p-5 shadow flex flex-col h-full relative">
      <div className="flex items-start mb-3">
        <BellRing className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
        <p className="font-medium text-sm">
          <span className="text-red-600 font">Barista alert:</span> {data.message}
        </p>
      </div>
      <button className="mt-auto bg-[#20945C] text-white py-2 px-4 rounded-lg transition-colors text-sm">
        {data.action}
      </button>
    </div>
  );
};
