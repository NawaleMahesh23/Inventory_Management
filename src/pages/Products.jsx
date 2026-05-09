import { useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/ProductCard";

import Analytics from "../components/Analytics";

import {
  addProduct,
  updateProduct,
} from "../redux/slices/productSlice";

function Products() {
  const dispatch = useDispatch();

  const products = useSelector(
    (state) => state.products.items
  );

  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("");

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === ""
          ? true
          : product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (acc, item) => acc + Number(item.stock),
    0
  );

  const totalValue = products.reduce(
    (acc, item) =>
      acc +
      Number(item.price) *
        Number(item.stock),
    0
  );

  const categories = [
    ...new Set(
      products.map((item) => item.category)
    ),
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      dispatch(
        updateProduct({
          id: editId,
          ...formData,
        })
      );

      setEditId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        ...formData,
      };

      dispatch(addProduct(newProduct));
    }

    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
    });
  };

  const handleEdit = (product) => {
    setEditId(product.id);

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Inventory Products
      </h1>

      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">
            Total Products
          </h2>

          <p className="text-3xl font-bold">
            {totalProducts}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">
            Total Stock
          </h2>

          <p className="text-3xl font-bold">
            {totalStock}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">
            Inventory Value
          </h2>

          <p className="text-3xl font-bold">
            ₹{totalValue}
          </p>
        </div>
      </div>

      <Analytics />

      {/* SEARCH */}

      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search product..."
          className="border p-3 rounded-lg flex-1"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="border p-3 rounded-lg"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(
              e.target.value
            )
          }
        >
          <option value="">
            All Categories
          </option>

          {categories.map(
            (category, index) => (
              <option
                key={index}
                value={category}
              >
                {category}
              </option>
            )
          )}
        </select>
      </div>

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow mb-8"
      >
        <div className="grid md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Product Name"
            className="border p-3 rounded-lg"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Category"
            className="border p-3 rounded-lg"
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Price"
            className="border p-3 rounded-lg"
            value={formData.price}
            onChange={(e) =>
              setFormData({
                ...formData,
                price: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Stock"
            className="border p-3 rounded-lg"
            value={formData.stock}
            onChange={(e) =>
              setFormData({
                ...formData,
                stock: e.target.value,
              })
            }
          />
        </div>

        <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg">
          {editId
            ? "Update Product"
            : "Add Product"}
        </button>
      </form>

      {/* PRODUCTS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            handleEdit={handleEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;