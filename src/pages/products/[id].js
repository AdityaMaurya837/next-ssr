export async function getServerSideProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();

  return {
    props: { product },
  };
}

export default function ProductDetail({ product }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Details</h1>
      <p><b>ID:</b> {product.id}</p>
      <p><b>Name:</b> {product.title}</p>
      <p><b>Description:</b> {product.description}</p>
      <a href="/products">⬅ Back to Products</a>
    </div>
  );
}
