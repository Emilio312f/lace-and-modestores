'use client';

import { useState, useEffect } from 'react';
import styles from './ProductModal.module.css';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  images: string;
}

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [imagesList, setImagesList] = useState<string[]>([]);

  useEffect(() => {
    try {
      const parsed = JSON.parse(product.images || '[]');
      if (parsed && Array.isArray(parsed) && parsed.length > 0) {
        setImagesList(parsed);
      } else {
        setImagesList([product.image]);
      }
    } catch {
      setImagesList([product.image]);
    }
    
    // Bloquear scroll de la página principal
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [product]);

  const nextImg = () => setCurrentIdx((i) => (i + 1) % imagesList.length);
  const prevImg = () => setCurrentIdx((i) => (i - 1 + imagesList.length) % imagesList.length);

  if (imagesList.length === 0) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={`${styles.modal} animate-fade-in`} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        
        <div className={styles.grid}>
          <div className={styles.carouselSection}>
            <div className={styles.mainImageContainer}>
              {imagesList.length > 1 && (
                <button className={`${styles.arrow} ${styles.left}`} onClick={prevImg}>‹</button>
              )}
              
              <img 
                src={imagesList[currentIdx]} 
                alt={`${product.name} - ${currentIdx + 1}`} 
                className={styles.mainImage}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTZlM2UwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSIjN2E3MjZhIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+U2luIGltYWdlbjwvdGV4dD48L3N2Zz4=';
                }}
              />

              {imagesList.length > 1 && (
                <button className={`${styles.arrow} ${styles.right}`} onClick={nextImg}>›</button>
              )}
            </div>
            
            {imagesList.length > 1 && (
              <div className={styles.thumbnails}>
                {imagesList.map((img, idx) => (
                  <button 
                    key={idx} 
                    className={`${styles.thumbBtn} ${currentIdx === idx ? styles.activeThumb : ''}`}
                    onClick={() => setCurrentIdx(idx)}
                  >
                    <img src={img} alt={`Miniatura ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.infoSection}>
            <div className={styles.categoryBadge}>{product.category}</div>
            <h2 className="font-serif">{product.name}</h2>
            <p className={styles.price}>S/ {product.price.toFixed(2)}</p>
            <div className={styles.divider}></div>
            <p className={styles.description}>{product.description}</p>
            
            <div className={styles.trustBadges}>
              <div className={styles.badge}>
                <span>🔒</span> Envío 100% Discreto
              </div>
              <div className={styles.badge}>
                <span>✨</span> Calidad Premium
              </div>
            </div>

            <a 
              href={`https://wa.me/51941968542?text=Hola,%20me%20interesa%20el%20producto:%20${encodeURIComponent(product.name)}%20(S/%20${product.price.toFixed(2)})`}
              target="_blank" 
              rel="noopener noreferrer"
              className={`button-primary ${styles.addToCartBtn}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: '#25D366', borderColor: '#25D366', color: '#fff' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Comprar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
