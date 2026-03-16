import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { fetchProducts } from './features/products/productsSlice';
import './index.css';

function App() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <main>
      <h1>Finastra Exam</h1>
      <p>Clothing store checkout app</p>

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <section>
          <h2>Products</h2>
          <ul>
            {items.map((product) => (
              <li key={product.id}>
                <strong>{product.title}</strong> - ${product.price}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default App;
