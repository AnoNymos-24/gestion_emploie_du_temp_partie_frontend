
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit, Save, Mail, Phone, MapPin, User, Calendar } from 'lucide-react';

const StudentProfilePage: React.FC = () => {
  const [editing, setEditing] = useState(false);
  
  const student = {
    name: 'Moussa Keïta',
    matricule: 'ETUD2023001',
    dateOfBirth: '15/05/1998',
    nationality: 'Guinéenne',
    avatar: '/student-avatar.jpg',
    email: 'moussa.keita@timeuniversity.edu',
    phone: '+224 623 45 67 89',
    address: '123 Rue Principale, Quartier Ratoma, Conakry, Guinée',
    academicLevel: 'Licence 2',
    specialization: 'Informatique',
    registrationDate: '01/09/2023'
  };

  return (
    <div className="space-y-4 p-4 max-w-md mx-auto md:max-w-2xl">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Mon Profil</h1>
        <Button 
          variant={editing ? "default" : "outline"}
          size="sm"
          onClick={() => setEditing(!editing)}
        >
          {editing ? <Save className="mr-1 h-4 w-4" /> : <Edit className="mr-1 h-4 w-4" />}
          {editing ? "Sauvegarder" : "Modifier"}
        </Button>
      </div>
      
      {/* Photo et infos de base */}
      <Card>
        <CardContent className="p-6 text-center">
          <Avatar className="h-20 w-20 mx-auto mb-4">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback className="text-xl">MK</AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-semibold">{student.name}</h2>
          <p className="text-sm text-muted-foreground">Matricule: {student.matricule}</p>
          <p className="text-sm text-muted-foreground">{student.academicLevel} - {student.specialization}</p>
        </CardContent>
      </Card>

      {/* Informations personnelles */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Informations personnelles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <Calendar className="h-3 w-3" /> Date de naissance
              </label>
              <Input value={student.dateOfBirth} disabled className="text-sm" />
            </div>
            
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Nationalité</label>
              <Input value={student.nationality} disabled className="text-sm" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Contact</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
              <Mail className="h-3 w-3" /> Email
            </label>
            <Input 
              value={student.email} 
              disabled={!editing} 
              className="text-sm"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
              <Phone className="h-3 w-3" /> Téléphone
            </label>
            <Input 
              value={student.phone} 
              disabled={!editing} 
              className="text-sm"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
              <MapPin className="h-3 w-3" /> Adresse
            </label>
            <Input 
              value={student.address} 
              disabled={!editing} 
              className="text-sm"
            />
          </div>
        </CardContent>
      </Card>

      {/* Informations académiques */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Informations académiques</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Niveau</p>
              <p className="font-medium">{student.academicLevel}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Filière</p>
              <p className="font-medium">{student.specialization}</p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-muted-foreground">Date d'inscription</p>
              <p className="font-medium">{student.registrationDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentProfilePage;
