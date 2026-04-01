import Btn from "./components/Btn";
import Card from "./components/Card";
import Product from "./components/product";

const App = () => {


  const Products = [
    {
      title: "Product 1",
      price: 19.99,
      image: "https://placehold.net/1.png"
    },
    {

      title: "Product 2",
      price: 29.99,
      image: "https://placehold.net/2.png"
    },
    {
      title: "Product 3",
      price: 39.99,
      image: "https://placehold.net/3.png"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <ul className="flex flex-row flex-wrap gap-4 justify-center items-center">
        {Products.map((product, idx) => (
          <li key={idx}>
            <Card>
              <Product title={product.title} price={product.price} image={product.image} />
            </Card>
          </li>
        ))}
      </ul>
    </div>

  )
};


export default App;