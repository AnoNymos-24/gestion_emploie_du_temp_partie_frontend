
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArticleForm } from '@/components/articles/ArticleForm';
import { ArticleList } from '@/components/articles/ArticleList';
import { CategoryManager } from '@/components/articles/CategoryManager';
import { useArticleCategories } from '@/hooks/useArticleCategories';
import { Search } from 'lucide-react';

export interface Article {
  id: string;
  title: string;
  content: string;
  date: Date;
  imageUrl?: string;
  category: string;
}

const ArticlesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { categories, addCategory, removeCategory } = useArticleCategories();

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Gestion des Articles</h1>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Rechercher des articles..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="articles" className="space-y-6">
        <TabsList>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="categories">Catégories</TabsTrigger>
        </TabsList>

        <TabsContent value="articles">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="lg:sticky lg:top-6 h-fit">
              <CardContent className="p-6">
                <ArticleForm />
              </CardContent>
            </Card>

            <ArticleList searchQuery={searchQuery} />
          </div>
        </TabsContent>

        <TabsContent value="categories">
          <div className="max-w-2xl">
            <CategoryManager
              categories={categories}
              onAddCategory={addCategory}
              onRemoveCategory={removeCategory}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ArticlesPage;
