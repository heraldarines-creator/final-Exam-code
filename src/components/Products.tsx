import React, { useState } from 'react';
import { ADD_TO_CART_DELAY, ADDED_STATE_DURATION } from '../config';
import Notification, { type NotificationType } from './Notification';

type Product = {
  id: number;
  image: string;
  name: string;
  category: string;
  description: string;
  specification: string;
  rating: number;
  price: number;
  quantity: number;
};

type NotificationState = {
  message: string;
  type: NotificationType;
} | null;

function Products({ addToCart }: { addToCart: (p: Product) => void }) {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      image: 'https://th.bing.com/th/id/OIP.ipkO7DONu3AolBTG6Nhy1QHaEo?w=258&h=180&c=7&r=0&o=7&pid=1.7&rm=3.',
      name: 'Classic Accessories',
      category: 'Accessories',
      description: 'A deep glams with the best accessories you buy.',
      specification: 'Male or Female',
      rating: 4.9,
      price: 50.00,
      quantity: 10,
    },
      {
     id: 2,
      image: 'https://th.bing.com/th/id/OIP.lS4z6KXN2QC_IGFkR1mTDwHaHa?w=184&h=184&c=7&r=0&o=7&pid=1.7&rm=3',
      name: 'Colored Lipstick',
      category: 'Accessories',
      description: 'Affordable and effective, that how we describe Sugar Lipsticks. Their Matte As Hell Crayons work very well with Mumbais weather. They do not chap your lips and keep the pigment in place..',
      specification: 'Female favorites',
      rating: 4.8,
      price: 12.05,
      quantity: 15,
    },
    {
      id: 3,
      image: 'https://is4.revolveassets.com/images/p4/n/z/FNEF-WY5052_V4.jpg',
      name: 'Atomic Blue Bag. ',
      category: 'Bags',
      description: 'Made in France, Structured leather handle Detachable shoulder strap, Original brand box, two dust bags, material and care booklet, and lock and key clochette included.',
      specification: '400ml, No added sugar',
      rating: 4.0,
      price: 80.99,
      quantity: 10,
    },
    {
       id: 4,
      image: 'https://th.bing.com/th/id/OIP.N47V-uA-PZ9p4_dOtKIpswHaHa?w=187&h=188&c=7&r=0&o=7&pid=1.7&rm=3',
      name: 'Leather Sling Bag',
      category: 'Bags',
      description: 'A vibrant and quality bags are serve to your everyday used.',
      specification: 'Male & Female',
      rating: 4.8,
      price: 39.99,
      quantity: 10,

    },
    {
      id: 5,
      image: 'https://th.bing.com/th/id/OIP.CxKGc9BwcefWWaKXCFVbNQHaFj?w=227&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
      name: 'Huawei MateBook D15',
      category: 'Gadgets',
      description: 'Immerse yourself in the beautiful 15.6-inch IPS FullView display. It features an impressive 87% screen-to-body ratio and slim bezels reduced to just 5.3 mm. The laptop is perfect for watching movies, doing creative tasks, or simply getting some work done.',
      specification: 'AMD Ryzen 7 3700U (4-ядрен, 8-нишков, 2.30 - 4.00GHz, 4MB кеш)',
      rating: 5.0,
      price: 5000.99,
      quantity: 15,
    },
    {
      id: 6,
      image: 'https://th.bing.com/th/id/OIP.on5z8FOJA6QI5sn8W4K5FQHaEK?w=282&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
      name: 'Iphone 17 Pro Max',
      category: 'Gadgets',
      description: ' The upcoming iPhone 17 series is gonna be huge in terms of the displays. Apple has decided to up its display game including Dynamic Island on all four models, unlike the latest ones at the time of writing this. All four models will get LTPO displays with 120Hz ProMotion technology to etch their prowess in terms of fluid animations and transitions at a high and variable refresh rate..',
      specification: 'Apple may introduce its own 5G Chip in 2025. Steering away from Qualcomm 5G modems, Apple 5G modems could offer improved network performance and efficiency, which could also impact iPhone 17 Pricing..',
      rating: 4.0,
      price: 6,
      quantity: 25,

    },
    {
      id: 7,
      image: 'https://image.made-in-china.com/2f0j00oKMVJNRFdmqS/High-Quality-Stock-Polo-T-Shirt-Embroidered-Cotton-Mens-Golf-Short-Sleeve-Polo-Shirt-Sport-Tshirt-with-Custom-Logo-Accept-Sample-Customization.jpg',
      name: 'Polo T-Shirt',
      category: 'Outfits',
      description: 'High Quality Stock Polo T-Shirt Embroidered Cotton Mens Golf Short Sleeve Polo Shirt Sport Tshirt with Custom Logo Accept Sample.',
      specification: 'Fabric stisfaction, and quality is good. and can use not just Males but also, Females 100%.',
      rating: 4.8,
      price: 14.99,
      quantity: 25,
    },
    {
      id: 8,
      image: 'https://images-cdn.ubuy.co.in/63fbf2a98e4e5c4ca074d2e4-harington-jacket-skinhead-1970-style.jpg',
      name: 'Colored Jackets',
      category: 'Outfits',
      description: 'The Harington Jacket captures the iconic 1970s skinhead style, blending vintage aesthetics with modern craftsmanship for a timeless look that resonates with motorcycle enthusiasts and mods alike..',
      specification: 'Classic retro 60s style bomber jacket with tartan lining, Made of 65% Polyester 35% Cotton with 100% Cotton lining, Features buttoned collar, front flap pockets, and inner chest pocket. Comfortable, fashionable, and available in various sizes, Dry clean only; suitable for vintage UK fashion enthusiastsSupplier of army surplus and outdoor wear with reliable delivery and hassle-free returns',
      rating: 4.6,
      price: 80.49,
      quantity: 12,
      },
      
  ]);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('customProducts');
      if (raw) {
        const extra = JSON.parse(raw) as Product[];
        if (Array.isArray(extra) && extra.length) {
          setProducts(prev => {
            const ids = new Set(prev.map(p => p.id));
            const toAdd = extra.filter(p => !ids.has(p.id));
            return toAdd.length ? [...prev, ...toAdd] : prev;
          });
        }
      }
    } catch (e) {
      
    }
  }, []);

  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [loadingIds, setLoadingIds] = useState<number[]>([]);
  const [notification, setNotification] = useState<NotificationState>(null);

  const calculateSubtotal = (price: number, quantity: number) => price * quantity;

  const overallTotal = products.reduce((total, product) => total + calculateSubtotal(product.price, product.quantity), 0);

  const filteredProducts = filterCategory === 'All' ? products : products.filter(p => p.category === filterCategory);

  const handleQuantityChange = (id: number, delta: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, quantity: Math.max(1, p.quantity + delta) } : p));
  };

  

  const handleAddToCart = (product: Product) => {
    if (loadingIds.includes(product.id) || addedIds.includes(product.id)) return;
    setLoadingIds(prev => [...prev, product.id]);
    window.setTimeout(() => {
      
      addToCart(product);
      setLoadingIds(prev => prev.filter(id => id !== product.id));
      setAddedIds(prev => [...prev, product.id]);
      
      // Show success notification
      setNotification({ message: `✓ "${product.name}" added to cart!`, type: 'success' });
      
      window.setTimeout(() => {
        setAddedIds(prev => prev.filter(id => id !== product.id));
      }, ADDED_STATE_DURATION);
    }, ADD_TO_CART_DELAY);
  };

  const handleRemoveProduct = (id: number) => {
    if (!window.confirm('Remove this product? This cannot be undone.')) return;
    setProducts(prev => prev.filter(p => p.id !== id));
    // remove from localStorage customProducts as well (if present)
    try {
      const raw = localStorage.getItem('customProducts');
      if (raw) {
        const arr = JSON.parse(raw) as Product[];
        const filtered = arr.filter(p => p.id !== id);
        localStorage.setItem('customProducts', JSON.stringify(filtered));
      }
    } catch (e) {
      // ignore
    }
    // also clean up any loading/added state and selectedProduct
    setLoadingIds(prev => prev.filter(x => x !== id));
    setAddedIds(prev => prev.filter(x => x !== id));
    setSelectedProduct(prev => (prev && prev.id === id ? null : prev));
  };

  return (
    <div className="products">
      <h2>Product Management</h2> 
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="filter">
        <label>Filter by Category:</label>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Accessories">Accessories</option>
          <option value="Bags">Bags</option>
          <option value="Gadgets">Gadgets</option>
          <option value="Outfits">Outfits</option>
        </select>
      </div>
      <div className="product-list">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <div className="meta">
              <span className="price">${product.price.toFixed(2)}</span>
              <div style={{height:6}} />
              <p className="muted">Qty: {product.quantity} {product.quantity < 5 && <span className="low-stock">Low Stock</span>}</p>
            </div>
            <p className="subtotal">Subtotal: ${calculateSubtotal(product.price, product.quantity).toFixed(2)}</p>
            <div className="actions">
              <button onClick={() => handleQuantityChange(product.id, 1)}>+</button>
              <button onClick={() => handleQuantityChange(product.id, -1)} disabled={product.quantity <= 1}>-</button>
              <button
                className={`${loadingIds.includes(product.id) ? 'loading' : ''} ${addedIds.includes(product.id) ? 'added' : ''}`.trim()}
                onClick={() => handleAddToCart(product)}
                disabled={loadingIds.includes(product.id)}
              >
                {loadingIds.includes(product.id) ? 'Adding...' : (addedIds.includes(product.id) ? 'Added' : 'Add to Cart')}
              </button>
              <button onClick={() => setSelectedProduct(product)}>View Details</button>
              <button onClick={() => handleRemoveProduct(product.id)} className="remove">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="total">
        <h3>Overall Total: ${overallTotal.toFixed(2)}</h3>
      </div>
      {selectedProduct && (
        <div className="product-modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close" onClick={() => setSelectedProduct(null)}>×</button>
            <div className="product-modal-inner">
              <h2>{selectedProduct.name}</h2>
              <img src={selectedProduct.image} alt={selectedProduct.name} />
              <p><strong>Description:</strong> {selectedProduct.description}</p>
              <p><strong>Specification:</strong> {selectedProduct.specification}</p>
              <p><strong>Rating:</strong> {selectedProduct.rating}/5</p>
              <p><strong>Price:</strong> ${selectedProduct.price}</p>
              <p><strong>Quantity:</strong> {selectedProduct.quantity}</p>
              <div style={{marginTop:12}}>
                <button onClick={() => setSelectedProduct(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default Products;
