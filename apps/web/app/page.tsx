'use client';

import Image from 'next/image';
import { Product } from '@monorepo/services';
import { useCartStore } from '@monorepo/store';
import { useProducts } from '@monorepo/hooks';
import styles from './page.module.css';

export default function Home() {
  const { products, loading, error } = useProducts();
  const { items, total, itemCount, addItem, removeItem, updateQuantity } = useCartStore();

  const handleAddToCart = (product: Product) => {
    addItem(product);
  };

  const handleRemoveFromCart = (productId: number) => {
    removeItem(productId);
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    updateQuantity(productId, quantity);
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
          <h1>E-commerce Store</h1>
          <p>Cargando productos...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
          <h1>E-commerce Store</h1>
          <p>{error}</p>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>E-commerce Store</h1>
        <div className={styles.cartInfo}>
          <span>Carrito: {itemCount} items - ${total.toFixed(2)}</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.productsGrid}>
          {products.map((product) => {
            const cartItem = items.find(item => item.product.id === product.id);
            const quantity = cartItem?.quantity || 0;

            return (
              <div key={product.id} className={styles.productCard}>
                <Image
                  src={product.image}
                  alt={product.title}
                  width={200}
                  height={200}
                  className={styles.productImage}
                />
                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productPrice}>${product.price}</p>
                <p className={styles.productDescription}>{product.description}</p>
                <div className={styles.productRating}>
                  ⭐ {product.rating.rate} ({product.rating.count} reviews)
                </div>
                
                {quantity > 0 ? (
                  <div className={styles.quantityControls}>
                    <button 
                      onClick={() => handleUpdateQuantity(product.id, quantity - 1)}
                      className={styles.quantityButton}
                    >
                      -
                    </button>
                    <span className={styles.quantity}>{quantity}</span>
                    <button 
                      onClick={() => handleUpdateQuantity(product.id, quantity + 1)}
                      className={styles.quantityButton}
                    >
                      +
                    </button>
                    <button 
                      onClick={() => handleRemoveFromCart(product.id)}
                      className={styles.removeButton}
                    >
                      Eliminar
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className={styles.addButton}
                  >
                    Agregar al carrito
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
