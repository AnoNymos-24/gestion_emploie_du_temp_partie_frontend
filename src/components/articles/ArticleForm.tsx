
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useArticleCategories } from '@/hooks/useArticleCategories';

export const ArticleForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date] = useState(new Date());
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);

  const { categories, addCategory } = useArticleCategories();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddNewCategory = () => {
    if (newCategoryInput.trim()) {
      const newCategory = addCategory(newCategoryInput.trim());
      setSelectedCategory(newCategory.id);
      setNewCategoryInput('');
      setShowNewCategoryInput(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCategory) {
      alert('Veuillez sélectionner une catégorie');
      return;
    }

    const selectedCategoryName = categories.find(cat => cat.id === selectedCategory)?.name || '';
    
    console.log({ 
      title, 
      content, 
      date, 
      image, 
      category: selectedCategoryName 
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Titre</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titre de l'article"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Date de publication</Label>
        <Input
          type="text"
          value={format(date, 'PPP', { locale: fr })}
          readOnly
          className="bg-muted"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Catégorie</Label>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Sélectionner une catégorie" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
            <SelectItem value="__new__" onSelect={() => setShowNewCategoryInput(true)}>
              + Nouvelle catégorie
            </SelectItem>
          </SelectContent>
        </Select>

        {showNewCategoryInput && (
          <div className="flex gap-2 mt-2">
            <Input
              placeholder="Nom de la nouvelle catégorie"
              value={newCategoryInput}
              onChange={(e) => setNewCategoryInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddNewCategory()}
            />
            <Button type="button" onClick={handleAddNewCategory}>
              Ajouter
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                setShowNewCategoryInput(false);
                setNewCategoryInput('');
              }}
            >
              Annuler
            </Button>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Contenu</Label>
        <Textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Contenu de l'article"
          className="min-h-[200px]"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Image</Label>
        <div className="flex flex-col gap-4">
          <Input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="cursor-pointer"
          />
          {preview && (
            <div className="relative aspect-video w-full">
              <img
                src={preview}
                alt="Aperçu"
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          )}
        </div>
      </div>

      <Button type="submit" className="w-full">
        Publier l'article
      </Button>
    </form>
  );
};
