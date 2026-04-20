'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  images: string; // JSON string
}

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Lencería Fina',
  });
  
  // Nuevas imágenes a subir (base64)
  const [imagesBase64, setImagesBase64] = useState<string[]>([]);
  // Imágenes ya existentes (URLs)
  const [existingImages, setExistingImages] = useState<string[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newBase64s: string[] = [];
      let loadedCount = 0;
      
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newBase64s.push(reader.result as string);
          loadedCount++;
          if (loadedCount === files.length) {
            setImagesBase64(prev => [...prev, ...newBase64s]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeNewImage = (index: number) => {
    setImagesBase64(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleEdit = (prod: Product) => {
    setEditingId(prod.id);
    setFormData({
      name: prod.name,
      description: prod.description,
      price: prod.price.toString(),
      category: prod.category,
    });
    
    try {
      const parsedImages = JSON.parse(prod.images || '[]');
      setExistingImages(parsedImages.length > 0 ? parsedImages : (prod.image ? [prod.image] : []));
    } catch {
      setExistingImages(prod.image ? [prod.image] : []);
    }
    
    setImagesBase64([]); // Limpiamos las nuevas al empezar a editar
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Seguro que deseas eliminar este producto?')) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    if (existingImages.length === 0 && imagesBase64.length === 0) {
      alert('Debes subir al menos una imagen.');
      setLoading(false);
      return;
    }

    try {
      const url = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';
      
      const payload: any = { ...formData, imagesBase64 };
      if (editingId) {
        payload.existingImages = existingImages;
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccess(true);
        setEditingId(null);
        setFormData({ name: '', description: '', price: '', category: 'Lencería Fina' });
        setImagesBase64([]);
        setExistingImages([]);
        fetchProducts();
      } else {
        alert('Error al guardar el producto');
      }
    } catch (err) {
      console.error(err);
      alert('Error de conexión');
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className={styles.adminContainer}>
      <header className={styles.header}>
        <h1 className="font-serif">Panel de Administración</h1>
        <Link href="/" className={styles.backLink}>← Volver a la Tienda</Link>
      </header>

      <div className={styles.content}>
        <div className={`glass-panel ${styles.formCard}`}>
          <h2>{editingId ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h2>
          {success && <div className={styles.successMsg}>¡Producto guardado exitosamente!</div>}
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Nombre del Producto</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Ej. Conjunto Lace Noir"
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Precio (S/)</label>
                <input 
                  type="number" 
                  step="0.10"
                  required 
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                  placeholder="Ej. 120.00"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Categoría</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  <option>Lencería Fina</option>
                  <option>Conjuntos</option>
                  <option>Bodys</option>
                  <option>Corsets</option>
                  <option>Ropa de Dormir</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Descripción</label>
              <textarea 
                required 
                rows={3}
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                placeholder="Describe el producto con elegancia..."
              />
            </div>

            <div className={styles.formGroup}>
              <label>Fotos del Producto (Carrusel)</label>
              <input 
                type="file" 
                accept="image/*" 
                multiple
                onChange={handleImageChange}
              />
              <p className={styles.helpText}>Puedes seleccionar múltiples fotos. La primera será la portada.</p>
              
              <div className={styles.previewGrid}>
                {existingImages.map((img, idx) => (
                  <div key={`ext-${idx}`} className={styles.previewItem}>
                    <img src={img} alt="Preview" />
                    <button type="button" onClick={() => removeExistingImage(idx)}>×</button>
                    {idx === 0 && <span className={styles.coverBadge}>Portada</span>}
                  </div>
                ))}
                {imagesBase64.map((b64, idx) => (
                  <div key={`new-${idx}`} className={styles.previewItem}>
                    <img src={b64} alt="Preview" />
                    <button type="button" onClick={() => removeNewImage(idx)}>×</button>
                    {(idx === 0 && existingImages.length === 0) && <span className={styles.coverBadge}>Portada</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.actionButtons}>
              <button type="submit" className="button-primary" disabled={loading}>
                {loading ? 'Guardando...' : (editingId ? 'Actualizar Producto' : 'Guardar Producto')}
              </button>
              {editingId && (
                <button type="button" className={styles.cancelBtn} onClick={() => {
                  setEditingId(null);
                  setFormData({ name: '', description: '', price: '', category: 'Lencería Fina' });
                  setImagesBase64([]);
                  setExistingImages([]);
                }}>
                  Cancelar Edición
                </button>
              )}
            </div>
          </form>
        </div>

        <div className={styles.listSection}>
          <h2 className="font-serif">Productos Subidos</h2>
          <div className={styles.productList}>
            {products.length === 0 ? (
              <p>No has subido ningún producto todavía.</p>
            ) : (
              products.map(prod => (
                <div key={prod.id} className={styles.productItem}>
                  <img src={prod.image} alt={prod.name} className={styles.thumb} />
                  <div className={styles.prodInfo}>
                    <h4>{prod.name}</h4>
                    <span className={styles.prodPrice}>S/ {prod.price.toFixed(2)}</span>
                  </div>
                  <div className={styles.prodActions}>
                    <button onClick={() => handleEdit(prod)} className={styles.editBtn}>Editar</button>
                    <button onClick={() => handleDelete(prod.id)} className={styles.deleteBtn}>Eliminar</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
