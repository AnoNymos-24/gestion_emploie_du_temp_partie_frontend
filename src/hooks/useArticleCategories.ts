
import { useState, useEffect } from 'react';
import { ArticleCategory } from '@/types';

const defaultCategories: ArticleCategory[] = [
  { id: '1', name: 'Club de foot', isDefault: true },
  { id: '2', name: 'Activité extrascolaire', isDefault: true },
  { id: '3', name: 'Information', isDefault: true },
  { id: '4', name: 'Actualité', isDefault: true },
  { id: '5', name: 'Club de réseau', isDefault: true },
  { id: '6', name: 'Électronique et robotique', isDefault: true },
  { id: '7', name: 'Club de développement', isDefault: true },
];

export const useArticleCategories = () => {
  const [categories, setCategories] = useState<ArticleCategory[]>(defaultCategories);

  const addCategory = (name: string) => {
    const existingCategory = categories.find(cat => cat.name.toLowerCase() === name.toLowerCase());
    if (existingCategory) {
      return existingCategory;
    }

    const newCategory: ArticleCategory = {
      id: Date.now().toString(),
      name,
      isDefault: false,
    };

    setCategories(prev => [...prev, newCategory]);
    return newCategory;
  };

  const removeCategory = (id: string) => {
    setCategories(prev => prev.filter(cat => cat.id !== id || cat.isDefault));
  };

  return {
    categories,
    addCategory,
    removeCategory,
  };
};
