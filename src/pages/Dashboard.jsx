import { useSelector } from "react-redux";

function Dashboard() {
  const products = useSelector(
    (state) => state.products.items
  );

  // ================= ANALYTICS =================

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (acc, item) => acc + Number(item.stock),
    0
  );

  const totalValue = products.reduce(
    (acc, item) =>
      acc + Number(item.price) * Number(item.stock),
    0
  );

  const lowStockProducts = products.filter(
    (item) => Number(item.stock) < 5
  );

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Welcome to Inventory Dashboard
      </p>

      {/* ================= CARDS ================= */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">
            Total Products
          </h2>

          <p className="text-4xl font-bold mt-2">
            {totalProducts}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">
            Total Stock
          </h2>

          <p className="text-4xl font-bold mt-2">
            {totalStock}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">
            Inventory Value
          </h2>

          <p className="text-4xl font-bold mt-2">
            ₹{totalValue}
          </p>
        </div>
      </div>

      {/* ================= LOW STOCK ================= */}

      <div className="bg-white p-6 rounded-2xl shadow mb-10">
        <h2 className="text-2xl font-bold mb-4">
          Low Stock Products
        </h2>

        {lowStockProducts.length === 0 ? (
          <p className="text-green-600">
            All products are in stock
          </p>
        ) : (
          <div className="space-y-4">
            {lowStockProducts.map((product) => (
              <div
                key={product.id}
                className="flex justify-between items-center border-b pb-3"
              >
                <div>
                  <h3 className="font-bold">
                    {product.name}
                  </h3>

                  <p className="text-gray-500">
                    {product.category}
                  </p>
                </div>

                <div className="text-red-500 font-bold">
                  {product.stock} Left
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= RECENT PRODUCTS ================= */}

      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-4">
          Recent Products
        </h2>

        <div className="space-y-4">
          {products.slice(-5).reverse().map((product) => (
            <div
              key={product.id}
              className="flex justify-between border-b pb-3"
            >
              <div>
                <h3 className="font-bold">
                  {product.name}
                </h3>

                <p className="text-gray-500">
                  {product.category}
                </p>
              </div>

              <div>
                ₹{product.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;