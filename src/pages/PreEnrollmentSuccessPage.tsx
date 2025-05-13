
import React from 'react';
import { CheckCircle, ArrowLeft, Home, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const PreEnrollmentSuccessPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 via-blue-600 to-blue-500 flex flex-col">
      {/* Header Bar */}
      <header className="bg-blue-900 text-white shadow-md py-3 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold">TIME UNIVERSITY</h1>
          <span className="hidden md:inline">| Pré-inscription</span>
        </div>
        <Button variant="ghost" className="text-white hover:bg-blue-800" asChild>
          <Link to="/">
            <Home className="mr-2 h-5 w-5" />
            Accueil
          </Link>
        </Button>
      </header>
      
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="max-w-lg w-full border-0 shadow-xl animate-fadeIn">
          <CardContent className="pt-6 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            
            <h1 className="text-2xl font-bold mb-4 text-blue-800">Candidature Soumise avec Succès!</h1>
            
            <p className="text-gray-600 mb-6">
              Votre dossier de pré-inscription a été reçu et sera examiné par notre équipe d'admission.
              Vous recevrez une notification par email concernant l'état de votre candidature dans les prochains jours.
            </p>
            
            <div className="p-4 rounded-md bg-blue-50 text-left mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">Prochaines étapes:</h3>
              <ul className="text-sm text-blue-800 list-disc pl-5 space-y-1">
                <li>Notre équipe d'admission examinera votre dossier complet</li>
                <li>Vous recevrez une réponse sous 3 à 5 jours ouvrés</li>
                <li>En cas d'acceptation, vous recevrez les détails pour finaliser votre inscription</li>
                <li>Pour toute question, contactez notre service d'admission: admissions@timeuniversity.edu</li>
              </ul>
            </div>
            
            <div className="p-4 rounded-md border text-left">
              <h3 className="font-semibold mb-2">Référence de votre candidature</h3>
              <p className="text-lg font-mono bg-gray-100 p-2 rounded flex justify-center">
                APP-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-{new Date().getFullYear()}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Conservez cette référence pour toutes vos communications avec l'université.
              </p>
            </div>
          </CardContent>
          
          <CardFooter className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Link to="/">
                <ArrowLeft className="h-4 w-4" />
                Retour à la page d'accueil
              </Link>
            </Button>
            
            <Button asChild className="gap-2 bg-orange-500 hover:bg-orange-600">
              <Link to="/student/login">
                <LogIn className="h-4 w-4" />
                Espace étudiant
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default PreEnrollmentSuccessPage;
