
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { mockAcademicPrograms } from '@/data/mockData';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AcademicProgram } from '@/types';
import { useToast } from '@/components/ui/use-toast';
import { Plus, Pencil } from 'lucide-react';

const AcademicProgramsPage: React.FC = () => {
  const [programs, setPrograms] = useState<AcademicProgram[]>(mockAcademicPrograms);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<AcademicProgram | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: '',
  });
  const { toast } = useToast();

  const handleOpenDialog = (program?: AcademicProgram) => {
    if (program) {
      setSelectedProgram(program);
      setFormData({
        name: program.name,
        description: program.description,
        duration: program.duration,
      });
    } else {
      setSelectedProgram(null);
      setFormData({
        name: '',
        description: '',
        duration: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    // Validate form
    if (!formData.name || !formData.description || !formData.duration) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (selectedProgram) {
      // Update existing program
      const updatedPrograms = programs.map((program) =>
        program.id === selectedProgram.id
          ? { ...program, ...formData }
          : program
      );
      setPrograms(updatedPrograms);
      toast({
        title: "Program Updated",
        description: `${formData.name} has been updated successfully.`,
      });
    } else {
      // Add new program
      const newProgram: AcademicProgram = {
        id: `${programs.length + 1}`,
        ...formData,
        resources: [],
      };
      setPrograms([...programs, newProgram]);
      toast({
        title: "Program Added",
        description: `${formData.name} has been added successfully.`,
      });
    }

    setIsDialogOpen(false);
  };

  const columns = [
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Description",
      accessorKey: "description",
    },
    {
      header: "Duration",
      accessorKey: "duration",
    },
    {
      header: "Resources",
      accessorKey: "resources",
      cell: (program: AcademicProgram) => (
        <span>{program.resources.length} resources</span>
      ),
    },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (program: AcademicProgram) => (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            handleOpenDialog(program);
          }}
        >
          <Pencil className="h-4 w-4 mr-2" />
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Academic Programs</h1>
          <p className="text-muted-foreground">
            Manage your academic programs and courses
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Program
        </Button>
      </div>

      <DataTable 
        data={programs} 
        columns={columns} 
        searchable 
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedProgram ? "Edit Program" : "Add New Program"}
            </DialogTitle>
            <DialogDescription>
              {selectedProgram
                ? "Update the details of the academic program."
                : "Add a new academic program to the system."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Program Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="E.g., Elementary Mathematics"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe the program..."
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                placeholder="E.g., 1 year, 6 months, etc."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {selectedProgram ? "Update Program" : "Add Program"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AcademicProgramsPage;
