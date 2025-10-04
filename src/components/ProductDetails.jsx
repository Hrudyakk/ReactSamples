import { useParams } from "react-router-dom";

const ProductDetails = ({ items }) => {

  const { id } = useParams();
  
  // find product by id

  const product = items.find(p => p._id === id);

  return (
    <div className="container py-5 text-center">
      <h2>{product?.name ?? "Unknown Product"}</h2>

      <img
        src={product?.image ?? "https://via.placeholder.com/250"}
        alt={product?.name ?? "No image"}
        style={{ width: "250px", objectFit: "contain" }}
      />

      <p><strong>Price:</strong> ₹{product?.price ?? "N/A"}</p>
      <p><strong>Rating:</strong> {product?.rating ?? "No rating"}</p>
    </div>
  );
};

export default ProductDetails;
