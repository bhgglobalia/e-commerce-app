// src/components/products/ProductForm.tsx
import React, { useState, useEffect } from 'react';
import "./ProductForm.css";

interface Props {
  onSubmit: (data: any) => void;
  initialData?: any;
  onCancel?: () => void;
}

export default function ProductForm({ onSubmit, initialData, onCancel }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDescription(initialData.description);
      setPrice(initialData.price);
      setStock(initialData.stock);
      setCategory(initialData.category);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, description, price, stock, category });
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid gray', padding: 10, marginBottom: 10 }}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(Number(e.target.value))} required />
      <input type="number" placeholder="Stock" value={stock} onChange={e => setStock(Number(e.target.value))} required />
      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <button type="submit">Save</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
