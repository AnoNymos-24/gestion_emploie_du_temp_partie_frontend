
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Edit, Trash2 } from 'lucide-react';

interface ArticleListProps {
  searchQuery: string;
}

// Mock data for demonstration
const mockArticles = [
  {
    id: '1',
    title: "Introduction à l'Université TIME",
    content: "TIME University est une institution d'enseignement supérieur...",
    date: new Date(),
    imageUrl: "/placeholder.svg",
    category: "Information"
  },
  {
    id: '2',
    title: "Nouveaux Programmes 2024",
    content: "Découvrez nos nouveaux programmes pour l'année académique...",
    date: new Date(),
    imageUrl: "/placeholder.svg",
    category: "Actualité"
  }
];

export const ArticleList: React.FC<ArticleListProps> = ({ searchQuery }) => {
  const filteredArticles = mockArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {filteredArticles.map((article) => (
        <Card key={article.id} className="overflow-hidden transition-all hover:shadow-lg">
          <CardHeader className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <CardTitle className="text-xl font-semibold">{article.title}</CardTitle>
                <Badge variant="secondary">{article.category}</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {format(article.date, 'PPP', { locale: fr })}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {article.imageUrl && (
              <div className="relative aspect-video w-full">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="rounded-lg object-cover w-full h-full"
                />
              </div>
            )}
            <p className="text-muted-foreground line-clamp-3">{article.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
