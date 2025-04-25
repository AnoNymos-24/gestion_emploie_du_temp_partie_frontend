
import React from 'react';
import { Event } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

// Mock data for registered users
const mockRegistrations = [
  { id: 'reg1', name: 'John Doe', email: 'john.doe@example.com', date: '2025-04-20T10:30:00Z' },
  { id: 'reg2', name: 'Jane Smith', email: 'jane.smith@example.com', date: '2025-04-20T11:45:00Z' },
  { id: 'reg3', name: 'Robert Johnson', email: 'robert.j@example.com', date: '2025-04-21T09:15:00Z' },
  { id: 'reg4', name: 'Sarah Wilson', email: 'sarah.w@example.com', date: '2025-04-21T14:20:00Z' },
  { id: 'reg5', name: 'Michael Brown', email: 'm.brown@example.com', date: '2025-04-22T08:05:00Z' },
];

interface EventRegistrationsListProps {
  event: Event;
  onClose: () => void;
}

const EventRegistrationsList: React.FC<EventRegistrationsListProps> = ({ event, onClose }) => {
  const handleExportCSV = () => {
    // In a real implementation, this would generate and download a CSV file
    console.log('Exporting registrations as CSV');
    
    // Mock implementation
    const csvContent = 
      "ID,Name,Email,Registration Date\n" + 
      mockRegistrations.map(reg => 
        `${reg.id},${reg.name},${reg.email},${new Date(reg.date).toLocaleDateString()}`
      ).join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${event.title.replace(/\s+/g, '_')}_registrations.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns = [
    {
      header: "Nom",
      accessorKey: "name",
    },
    {
      header: "Email",
      accessorKey: "email",
    },
    {
      header: "Date d'inscription",
      accessorKey: "date",
      cell: (item: any) => new Date(item.date).toLocaleDateString('fr-FR'),
    },
  ];

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Inscriptions: {event.title} ({mockRegistrations.length})
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button variant="outline" onClick={handleExportCSV}>
              <Download className="h-4 w-4 mr-2" />
              Exporter CSV
            </Button>
          </div>

          <DataTable
            data={mockRegistrations}
            columns={columns}
            searchable
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EventRegistrationsList;
