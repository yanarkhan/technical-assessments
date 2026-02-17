import { useState } from "react";
import { AddWidget } from "../components/AddWidget";
import { WidgetModal } from "../components/WidgetModal";
import { widgetOptions as allWidgetOptions } from "../data/dummyData";

export const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeSlotId, setActiveSlotId] = useState(null);

  const [widgetContents, setWidgetContents] = useState(() => {
    const initialContent = {};

    initialContent["slot-0"] = {
      ...allWidgetOptions.find((w) => w.id === "notification-banner"),
    };
    initialContent["slot-1"] = {
      ...allWidgetOptions.find((w) => w.id === "total-revenue-card"),
    };
    initialContent["slot-2"] = {
      ...allWidgetOptions.find((w) => w.id === "products-sold-card"),
    };
    initialContent["slot-3"] = {
      ...allWidgetOptions.find((w) => w.id === "sales-increase-card"),
    };
    initialContent["slot-4"] = {
      ...allWidgetOptions.find((w) => w.id === "customer-growth-card"),
    };
    initialContent["slot-5"] = {
      ...allWidgetOptions.find((w) => w.id === "top-products-table"),
    };
    initialContent["slot-6"] = {
      ...allWidgetOptions.find((w) => w.id === "barista-alert-card"),
    };
    initialContent["slot-7"] = null;
    initialContent["slot-8"] = {
      ...allWidgetOptions.find((w) => w.id === "annual-revenue-chart"),
    };
    initialContent["slot-9"] = null;

    return initialContent;
  });

  const handleOpenModal = (slotId) => {
    setActiveSlotId(slotId);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setActiveSlotId(null);
  };

  const handleAddWidgetToSlot = (widgetData, slotId) => {
    setWidgetContents((prevContents) => ({
      ...prevContents,
      [slotId]: widgetData,
    }));
    setShowModal(false);
    setActiveSlotId(null);
  };

  const handleRemoveWidgetFromSlot = (slotId) => {
    setWidgetContents((prevContents) => ({
      ...prevContents,
      [slotId]: null,
    }));
  };

  return (
    <div className="px-4 py-4 bg-gray-100 min-h-screen sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="md:col-span-2 lg:col-span-4">
          <AddWidget
            slotId="slot-0"
            content={widgetContents["slot-0"]}
            onOpenModal={handleOpenModal}
            onRemoveContent={handleRemoveWidgetFromSlot}
          />
        </div>

        <AddWidget
          slotId="slot-1"
          content={widgetContents["slot-1"]}
          onOpenModal={handleOpenModal}
          onRemoveContent={handleRemoveWidgetFromSlot}
        />
        <AddWidget
          slotId="slot-2"
          content={widgetContents["slot-2"]}
          onOpenModal={handleOpenModal}
          onRemoveContent={handleRemoveWidgetFromSlot}
        />
        <AddWidget
          slotId="slot-3"
          content={widgetContents["slot-3"]}
          onOpenModal={handleOpenModal}
          onRemoveContent={handleRemoveWidgetFromSlot}
        />
        <AddWidget
          slotId="slot-4"
          content={widgetContents["slot-4"]}
          onOpenModal={handleOpenModal}
          onRemoveContent={handleRemoveWidgetFromSlot}
        />

        <div className="md:col-span-2 lg:col-span-4">
          <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-none md:grid-rows-3 gap-4">
            <div className="col-span-1 md:col-span-2 row-span-1 md:row-span-3">
              <AddWidget
                slotId="slot-5"
                content={widgetContents["slot-5"]}
                onOpenModal={handleOpenModal}
                onRemoveContent={handleRemoveWidgetFromSlot}
              />
            </div>
            <div className="col-span-1 md:col-span-1 row-span-1 md:row-span-1">
              <AddWidget
                slotId="slot-6"
                content={widgetContents["slot-6"]}
                onOpenModal={handleOpenModal}
                onRemoveContent={handleRemoveWidgetFromSlot}
              />
            </div>
            <div className="col-span-1 md:col-span-1 row-span-1 md:row-span-2">
              <AddWidget
                slotId="slot-7"
                content={widgetContents["slot-7"]}
                onOpenModal={handleOpenModal}
                onRemoveContent={handleRemoveWidgetFromSlot}
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-2 lg:col-span-4">
          <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-none md:grid-rows-3 gap-4 h-auto md:h-96">
            <div className="col-span-1 row-span-1 md:row-span-3">
              <AddWidget
                slotId="slot-8"
                content={widgetContents["slot-8"]}
                onOpenModal={handleOpenModal}
                onRemoveContent={handleRemoveWidgetFromSlot}
              />
            </div>
            <div className="col-span-1 row-span-1 md:row-span-3">
              <AddWidget
                slotId="slot-9"
                content={widgetContents["slot-9"]}
                onOpenModal={handleOpenModal}
                onRemoveContent={handleRemoveWidgetFromSlot}
              />
            </div>
          </div>
        </div>
      </div>

      <WidgetModal
        isOpen={showModal}
        onClose={handleCloseModal}
        onAddWidget={handleAddWidgetToSlot}
        currentSlotId={activeSlotId}
      />
    </div>
  );
};
