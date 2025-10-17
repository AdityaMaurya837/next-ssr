import Link from "next/link";

export async function getServerSideProps() {
  console.log("📡 Fetching products from Fake Store API...");

  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  console.log("Products fetched on SERVER:", products.length);
  console.log(products.slice(0, 2)); // show first 2 items for preview

  return {
    props: { products }, // SSR
  };
}

export default function ProductsPage({ products }) {
  // This console.log runs on the client (browser)
  console.log(" Products received on CLIENT:", products.length);
  console.log(products.slice(0, 2)); // show first 2 items for preview

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>
                <Link href={`/products/${item.id}`}>{item.id}</Link>
              </td>
              <td>{item.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
