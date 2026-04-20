import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { prisma } from '../lib/db';
import styles from './page.module.css';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className="container">
            <h1 className={`${styles.title} animate-fade-in font-serif`}>
              Sensualidad & Elegancia
            </h1>
            <p className={`${styles.subtitle} animate-fade-in`} style={{ animationDelay: '0.2s' }}>
              Descubre nuestra nueva colección. Piezas delicadas diseñadas para abrazar tu figura y celebrar tu feminidad en la intimidad.
            </p>
          </div>
        </section>

        {/* Banner de Discreción */}
        <section className={`${styles.privacyBanner} animate-fade-in`} style={{ animationDelay: '0.4s' }}>
          <div className={`container ${styles.bannerContainer}`}>
            <div className={styles.bannerIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <div className={styles.bannerText}>
              <h3 className="font-serif">Envíos 100% discretos 📦</h3>
              <span>|</span>
              <p>Empaques neutros y sin etiquetas visibles para tu total privacidad.</p>
            </div>
          </div>
        </section>

        {/* Catálogo Section */}
        <section className={styles.catalogSection}>
          <div className="container">
            <h2 className={`${styles.sectionTitle} font-serif`}>Colección Exclusiva</h2>
            <div className={styles.grid}>
              {products.length === 0 ? (
                <p style={{ textAlign: 'center', gridColumn: '1 / -1', color: '#7A726A' }}>
                  Aún no hay productos. Ingresa a /admin para agregar tu primer producto.
                </p>
              ) : (
                products.map((product, index) => (
                  <div key={product.id} style={{ animationDelay: `${0.1 * index}s` }}>
                    <ProductCard product={product as any} />
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
