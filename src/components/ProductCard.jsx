import { useDispatch } from "react-redux";
import { deleteProduct } from "../redux/slices/productSlice";

function ProductCard({
  product,
  handleEdit,
}) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-bold">
        {product.name}
      </h2>

      <p className="text-gray-500">
        {product.category}
      </p>

      <p className="mt-2">
        Price: ₹{product.price}
      </p>

      <p className="mt-2">
        Stock: {product.stock}
      </p>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => handleEdit(product)}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
        >
          Edit
        </button>

        <button
          onClick={() =>
            dispatch(deleteProduct(product.id))
          }
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;