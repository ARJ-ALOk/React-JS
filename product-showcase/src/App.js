import './App.css';
import ProductCard from './components/ProductCard/ProductCard';
import { products } from './components/data/products';
function App() {

  return (
    <div className="App">
      <header><h1>Product Showcase</h1>
      <p>Discover our amazing products</p>
      </header>
      

      <main className="product-grid">
        {products.map(product =>
          <ProductCard
          key={product.id}
          // {...product} --> this is the shortcut which covers all the props in once
          name={product.name}
          description={product.description}
          price={product.price}
          image={product.image}
          onSale={product.onSale}
          saleprice={product.saleprice}></ProductCard>
        )}
      </main>
    </div>
  );
}

export default App;
