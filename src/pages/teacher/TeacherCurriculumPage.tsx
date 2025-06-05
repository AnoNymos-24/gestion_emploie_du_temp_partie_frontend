
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookOpen, Target, FileText, Calendar, Download } from 'lucide-react';

interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
  classIds: string[];
  curriculum?: string;
  objectives?: string[];
  resources?: string[];
}

interface Class {
  id: string;
  name: string;
  level: number;
  cycle: string;
}

const TeacherCurriculumPage: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('all');

  // Mock data - would come from API
  const teacherSubjects: Subject[] = [
    {
      id: '1',
      name: 'Mathématiques',
      code: 'MATH101',
      description: 'Cours de mathématiques fondamentales pour la première année',
      classIds: ['1', '2'],
      curriculum: 'Programme complet de mathématiques incluant l\'algèbre, la géométrie et l\'analyse.',
      objectives: [
        'Maîtriser les concepts fondamentaux de l\'algèbre',
        'Comprendre les principes de base de la géométrie',
        'Acquérir les bases de l\'analyse mathématique',
        'Développer les capacités de raisonnement logique'
      ],
      resources: [
        'Manuel de mathématiques - Niveau L1',
        'Exercices corrigés',
        'Supports de cours numériques'
      ]
    },
    {
      id: '2',
      name: 'Algorithmique',
      code: 'ALGO201',
      description: 'Introduction à l\'algorithmique et à la programmation',
      classIds: ['2', '3'],
      curriculum: 'Étude des algorithmes fondamentaux et structures de données.',
      objectives: [
        'Comprendre les concepts algorithmiques de base',
        'Maîtriser les structures de données classiques',
        'Analyser la complexité des algorithmes',
        'Implémenter des solutions efficaces'
      ],
      resources: [
        'Introduction to Algorithms - Cormen',
        'Exercices pratiques en Python',
        'Projets d\'application'
      ]
    }
  ];

  const classes: Class[] = [
    { id: '1', name: 'L1 Info A', level: 1, cycle: 'Licence' },
    { id: '2', name: 'L2 Info B', level: 2, cycle: 'Licence' },
    { id: '3', name: 'M1 Info', level: 1, cycle: 'Master' }
  ];

  const currentSubject = teacherSubjects.find(s => s.id === selectedSubject);
  const availableClasses = classes.filter(c => 
    currentSubject?.classIds.includes(c.id) || selectedSubject === ''
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Programme Pédagogique</h1>
          <p className="text-gray-600">Consultation des programmes de vos matières assignées</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Exporter PDF
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Sélection</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une matière" />
              </SelectTrigger>
              <SelectContent>
                {teacherSubjects.map((subject) => (
                  <SelectItem key={subject.id} value={subject.id}>
                    {subject.name} ({subject.code})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une classe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les classes</SelectItem>
                {availableClasses.map((classe) => (
                  <SelectItem key={classe.id} value={classe.id}>
                    {classe.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Subject Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teacherSubjects.map((subject) => (
          <Card key={subject.id} className={`cursor-pointer transition-all ${
            selectedSubject === subject.id ? 'ring-2 ring-blue-500' : ''
          }`} onClick={() => setSelectedSubject(subject.id)}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <BookOpen className="h-6 w-6 text-blue-600" />
                <Badge variant="outline">{subject.code}</Badge>
              </div>
              <CardTitle className="text-lg">{subject.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-3">{subject.description}</p>
              <div className="flex flex-wrap gap-1">
                {classes.filter(c => subject.classIds.includes(c.id)).map((classe) => (
                  <Badge key={classe.id} variant="secondary" className="text-xs">
                    {classe.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View */}
      {currentSubject && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">{currentSubject.name}</CardTitle>
                <p className="text-gray-600">{currentSubject.code}</p>
              </div>
              <Badge variant="outline" className="text-sm">
                {classes.filter(c => currentSubject.classIds.includes(c.id)).length} classe(s)
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="curriculum" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="curriculum">Programme</TabsTrigger>
                <TabsTrigger value="objectives">Objectifs</TabsTrigger>
                <TabsTrigger value="resources">Ressources</TabsTrigger>
              </TabsList>
              
              <TabsContent value="curriculum" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Contenu du Programme
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-64">
                      <div className="space-y-4">
                        <p className="text-gray-700 leading-relaxed">
                          {currentSubject.curriculum}
                        </p>
                        <div className="border-t pt-4">
                          <h4 className="font-semibold mb-2">Classes concernées :</h4>
                          <div className="flex flex-wrap gap-2">
                            {classes.filter(c => currentSubject.classIds.includes(c.id)).map((classe) => (
                              <Badge key={classe.id} variant="outline">
                                {classe.name} - {classe.cycle} {classe.level}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="objectives" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Objectifs Pédagogiques
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-64">
                      <ul className="space-y-3">
                        {currentSubject.objectives?.map((objective, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="resources" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Ressources Pédagogiques
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-64">
                      <ul className="space-y-3">
                        {currentSubject.resources?.map((resource, index) => (
                          <li key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <FileText className="h-5 w-5 text-gray-500" />
                            <span className="text-gray-700">{resource}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TeacherCurriculumPage;
