export const ProductList = ({ data }) => {
  return (
    <div className="bg-white rounded-lg p-5 shadow h-full relative">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Products</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nama Produk
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID Produk
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Penjualan
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Harga
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stok
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 text-sm">
            {data.map((product, index) => (
              <tr key={index}>
                <td className="px-4 py-2 whitespace-nowrap">{product.nama}</td>
                <td className="px-4 py-2 whitespace-nowrap">{product.id}</td>
                <td className="px-4 py-2 whitespace-nowrap">
                  {product.penjualan}
                </td>
                <td className="px-4 py-2 whitespace-nowrap">
                  Rp {product.harga}
                </td>
                <td className="px-4 py-2 whitespace-nowrap">{product.stok}</td>
                <td className="px-4 py-2 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      product.status === "In Stock"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
