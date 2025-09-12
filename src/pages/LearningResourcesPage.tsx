
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { mockLearningResources, mockAcademicPrograms } from '@/data/mockData';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LearningResource } from '@/types';
import { useToast } from '@/components/ui/use-toast';
import { Plus, Pencil, Trash2, FileText, Video, Link as LinkIcon } from 'lucide-react';
import { format } from 'date-fns';

const LearningResourcesPage: React.FC = () => {
  const [resources, setResources] = useState<LearningResource[]>(mockLearningResources);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<LearningResource | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'document',
    url: '',
    programId: '',
  });
  const { toast } = useToast();

  const handleOpenDialog = (resource?: LearningResource) => {
    if (resource) {
      setSelectedResource(resource);
      setFormData({
        title: resource.title,
        description: resource.description,
        type: resource.type,
        url: resource.url,
        programId: resource.programId,
      });
    } else {
      setSelectedResource(null);
      setFormData({
        title: '',
        description: '',
        type: 'document',
        url: '',
        programId: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleOpenDeleteDialog = (resource: LearningResource) => {
    setSelectedResource(resource);
    setIsDeleteDialogOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    // Validate form
    if (!formData.title || !formData.description || !formData.url || !formData.programId) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (selectedResource) {
      // Update existing resource
      const updatedResources = resources.map((resource) =>
        resource.id === selectedResource.id
          ? { 
              ...resource, 
              title: formData.title,
              description: formData.description,
              type: formData.type as 'document' | 'video' | 'link',
              url: formData.url,
              programId: formData.programId,
            }
          : resource
      );
      setResources(updatedResources);
      toast({
        title: "Resource Updated",
        description: `${formData.title} has been updated successfully.`,
      });
    } else {
      // Add new resource
      const newResource: LearningResource = {
        id: `${resources.length + 1}`,
        title: formData.title,
        description: formData.description,
        type: formData.type as 'document' | 'video' | 'link',
        url: formData.url,
        programId: formData.programId,
        createdAt: new Date().toISOString(),
      };
      setResources([...resources, newResource]);
      toast({
        title: "Resource Added",
        description: `${formData.title} has been added successfully.`,
      });
    }

    setIsDialogOpen(false);
  };

  const handleDelete = () => {
    if (selectedResource) {
      const updatedResources = resources.filter((resource) => resource.id !== selectedResource.id);
      setResources(updatedResources);
      toast({
        title: "Resource Deleted",
        description: `${selectedResource.title} has been deleted successfully.`,
      });
      setIsDeleteDialogOpen(false);
    }
  };

  const getResourceTypeIcon = (type: string) => {
    switch (type) {
      case 'document':
        return <FileText className="h-4 w-4 text-blue-500" />;
      case 'video':
        return <Video className="h-4 w-4 text-red-500" />;
      case 'link':
        return <LinkIcon className="h-4 w-4 text-green-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getProgramName = (programId: string) => {
    const program = mockAcademicPrograms.find(p => p.id === programId);
    return program ? program.name : 'Unknown Program';
  };

  const columns = [
    {
      header: "Title",
      accessorKey: "title",
      cell: (resource: LearningResource) => (
        <div className="flex items-center space-x-2">
          {getResourceTypeIcon(resource.type)}
          <span>{resource.title}</span>
        </div>
      ),
    },
    {
      header: "Description",
      accessorKey: "description",
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: (resource: LearningResource) => (
        <span className="capitalize">{resource.type}</span>
      ),
    },
    {
      header: "Program",
      accessorKey: "programId",
      cell: (resource: LearningResource) => (
        <span>{getProgramName(resource.programId)}</span>
      ),
    },
    {
      header: "Date Added",
      accessorKey: "createdAt",
      cell: (resource: LearningResource) => (
        <span>{format(new Date(resource.createdAt), 'PPP')}</span>
      ),
    },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (resource: LearningResource) => (
        <div className="flex space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              handleOpenDialog(resource);
            }}
          >
            <Pencil className="h-4 w-4" />
            <span className="sr-only">Edit</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              handleOpenDeleteDialog(resource);
            }}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Learning Resources</h1>
          <p className="text-muted-foreground">
            Manage learning materials for academic programs
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Resource
        </Button>
      </div>

      <DataTable 
        data={resources} 
        columns={columns as any} 
        searchable 
      />

      {/* Add/Edit Resource Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedResource ? "Edit Resource" : "Add New Resource"}
            </DialogTitle>
            <DialogDescription>
              {selectedResource
                ? "Update the details of the learning resource."
                : "Add a new learning resource to an academic program."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="E.g., Introduction to Algebra"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe the resource..."
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">Resource Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => handleSelectChange('type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="document">Document</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="link">Link</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="url">URL or File Path</Label>
              <Input
                id="url"
                name="url"
                value={formData.url}
                onChange={handleInputChange}
                placeholder="E.g., /documents/file.pdf or https://example.com"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="programId">Academic Program</Label>
              <Select
                value={formData.programId}
                onValueChange={(value) => handleSelectChange('programId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select program" />
                </SelectTrigger>
                <SelectContent>
                  {mockAcademicPrograms.map((program) => (
                    <SelectItem key={program.id} value={program.id}>
                      {program.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {selectedResource ? "Update Resource" : "Add Resource"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedResource?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LearningResourcesPage;
