export const NotificationBanner = ({ data }) => {
  const { percentage, product } = data;

  return (
    <div className="bg-white text-gray-900 px-6 py-3 rounded-lg flex items-center h-full shadow-sm">
      <span className="text-xl mr-3 flex-shrink-0">🔔</span>
      <p className="text-sm sm:text-base">
        Hari ini kamu menjual{" "}
        <span className="text-green-600 font-semibold">{percentage}</span> lebih
        banyak dari kemarin,{" "}
        <span className="text-green-600 font-semibold">{product}</span> jadi
        produk terlaris loh!
      </p>
    </div>
  );
};
