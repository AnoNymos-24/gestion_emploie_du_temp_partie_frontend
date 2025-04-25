
import React from 'react';
import { Timetable } from '@/types';

export const timetableColumns = [
  { header: 'Jour', accessorKey: 'jour' as keyof Timetable },
  { header: 'Début', accessorKey: 'heureDebut' as keyof Timetable },
  { header: 'Fin', accessorKey: 'heureFin' as keyof Timetable },
  { header: 'Matière', accessorKey: 'matiere' as keyof Timetable },
];

