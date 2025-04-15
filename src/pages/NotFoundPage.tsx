
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-9xl font-bold text-primary">404</h1>
      <h2 className="text-2xl font-semibold mt-4">Page Non Trouvée</h2>
      <p className="text-muted-foreground mt-2 max-w-md">
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Button asChild className="mt-6">
        <Link to="/dashboard">Retour au Tableau de Bord</Link>
      </Button>
    </div>
  );
};

export default NotFoundPage;
