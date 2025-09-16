import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '../hooks/use-toast';
import { 
  Upload, 
  FileText, 
  Users, 
  BookOpen, 
  MapPin,
  CheckCircle,
  AlertCircle,
  Download,
  Plus,
  Trash2,
  Edit
} from 'lucide-react';

const UploadData = () => {
  const { toast } = useToast();
  const [uploadProgress, setUploadProgress] = useState({});
  const [files, setFiles] = useState({});
  const [manualData, setManualData] = useState({
    students: [],
    faculty: [],
    courses: [],
    rooms: []
  });
  const [newEntry, setNewEntry] = useState({});

  const uploadTypes = [
    {
      id: 'students',
      title: 'Students Data',
      icon: Users,
      color: 'bg-blue-500',
      description: 'Upload student information with roll numbers, batches, and branches',
      sampleFormat: 'Name, Roll No, Batch, Branch, Email'
    },
    {
      id: 'faculty',
      title: 'Faculty Data',
      icon: Users,
      color: 'bg-green-500',
      description: 'Upload faculty details with departments and specializations',
      sampleFormat: 'Name, Employee ID, Department, Email, Specialization'
    },
    {
      id: 'courses',
      title: 'Courses Data',
      icon: BookOpen,
      color: 'bg-purple-500',
      description: 'Upload course information with credits and prerequisites',
      sampleFormat: 'Course Name, Course Code, Credits, Department, Prerequisites'
    },
    {
      id: 'rooms',
      title: 'Rooms Data',
      icon: MapPin,
      color: 'bg-orange-500',
      description: 'Upload room details with capacity and equipment',
      sampleFormat: 'Room Name, Capacity, Type, Equipment, Building'
    }
  ];

  const handleFileUpload = (type) => {
    // Simulate file upload
    setUploadProgress(prev => ({ ...prev, [type]: 0 }));
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const newProgress = Math.min((prev[type] || 0) + 10, 100);
        if (newProgress === 100) {
          clearInterval(interval);
          toast({
            title: "Upload Successful",
            description: `${type} data uploaded successfully`,
          });
          setFiles(prev => ({ ...prev, [type]: `${type}_data.csv` }));
        }
        return { ...prev, [type]: newProgress };
      });
    }, 200);
  };

  const downloadSample = (type) => {
    toast({
      title: "Sample Downloaded",
      description: `Sample ${type} CSV file downloaded`,
    });
  };

  const addManualEntry = (type) => {
    if (!newEntry[type] || Object.keys(newEntry[type]).length === 0) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    setManualData(prev => ({
      ...prev,
      [type]: [...prev[type], { ...newEntry[type], id: Date.now() }]
    }));

    setNewEntry(prev => ({ ...prev, [type]: {} }));
    
    toast({
      title: "Entry Added",
      description: `New ${type.slice(0, -1)} added successfully`,
    });
  };

  const deleteEntry = (type, id) => {
    setManualData(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item.id !== id)
    }));
    
    toast({
      title: "Entry Deleted",
      description: `${type.slice(0, -1)} deleted successfully`,
    });
  };

  const renderManualEntryForm = (type) => {
    const fields = {
      students: [
        { key: 'name', label: 'Student Name', type: 'text' },
        { key: 'rollNo', label: 'Roll Number', type: 'text' },
        { key: 'batch', label: 'Batch', type: 'text' },
        { key: 'branch', label: 'Branch', type: 'text' },
        { key: 'email', label: 'Email', type: 'email' }
      ],
      faculty: [
        { key: 'name', label: 'Faculty Name', type: 'text' },
        { key: 'employeeId', label: 'Employee ID', type: 'text' },
        { key: 'department', label: 'Department', type: 'text' },
        { key: 'email', label: 'Email', type: 'email' },
        { key: 'specialization', label: 'Specialization', type: 'text' }
      ],
      courses: [
        { key: 'name', label: 'Course Name', type: 'text' },
        { key: 'code', label: 'Course Code', type: 'text' },
        { key: 'credits', label: 'Credits', type: 'number' },
        { key: 'department', label: 'Department', type: 'text' },
        { key: 'prerequisites', label: 'Prerequisites', type: 'text' }
      ],
      rooms: [
        { key: 'name', label: 'Room Name', type: 'text' },
        { key: 'capacity', label: 'Capacity', type: 'number' },
        { key: 'type', label: 'Room Type', type: 'text' },
        { key: 'equipment', label: 'Equipment', type: 'text' },
        { key: 'building', label: 'Building', type: 'text' }
      ]
    };

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields[type]?.map(field => (
            <div key={field.key}>
              <Label htmlFor={field.key}>{field.label}</Label>
              <Input
                id={field.key}
                type={field.type}
                value={newEntry[type]?.[field.key] || ''}
                onChange={(e) => setNewEntry(prev => ({
                  ...prev,
                  [type]: {
                    ...prev[type],
                    [field.key]: e.target.value
                  }
                }))}
                className="mt-1"
              />
            </div>
          ))}
        </div>
        <Button onClick={() => addManualEntry(type)} className="w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add {type.slice(0, -1)}
        </Button>
      </div>
    );
  };

  const renderDataTable = (type) => {
    const data = manualData[type];
    if (!data || data.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          No {type} data added yet
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {data.map((item, index) => (
          <Card key={item.id} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  {Object.entries(item).filter(([key]) => key !== 'id').map(([key, value]) => (
                    <div key={key}>
                      <span className="font-medium text-gray-600 capitalize">{key}:</span>
                      <span className="ml-1">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-3 h-3" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => deleteEntry(type, item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Upload Data</h1>
        <p className="text-gray-600 mt-1">Import or manually add student, faculty, course, and room data</p>
      </div>

      {/* Upload Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {uploadTypes.map((type) => {
          const Icon = type.icon;
          return (
            <Card key={type.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-lg">
                  <div className={`p-2 rounded-lg ${type.color} mr-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {type.title}
                </CardTitle>
                <p className="text-sm text-gray-600">{type.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* File Upload Area */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Drag & drop CSV files or click to browse
                  </p>
                  <Button 
                    size="sm" 
                    onClick={() => handleFileUpload(type.id)}
                    className="mb-2"
                  >
                    Choose File
                  </Button>
                  
                  {/* Upload Progress */}
                  {uploadProgress[type.id] !== undefined && (
                    <div className="mt-3">
                      <Progress value={uploadProgress[type.id]} className="h-2" />
                      <p className="text-xs text-gray-500 mt-1">
                        Uploading... {uploadProgress[type.id]}%
                      </p>
                    </div>
                  )}

                  {/* Upload Success */}
                  {files[type.id] && (
                    <div className="mt-3 flex items-center justify-center text-green-600">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      <span className="text-sm">{files[type.id]} uploaded</span>
                    </div>
                  )}
                </div>

                {/* Sample Format */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Sample Format:</p>
                  <code className="text-xs text-gray-800">{type.sampleFormat}</code>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => downloadSample(type.id)}
                    className="flex-1"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Sample CSV
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                  >
                    <FileText className="w-3 h-3 mr-1" />
                    Validate
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Manual Data Entry */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Manual Data Entry</CardTitle>
          <p className="text-sm text-gray-600">Add individual records manually</p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="students">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="faculty">Faculty</TabsTrigger>
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
            </TabsList>
            
            {['students', 'faculty', 'courses', 'rooms'].map(type => (
              <TabsContent key={type} value={type} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Add Form */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Add New {type.slice(0, -1)}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {renderManualEntryForm(type)}
                    </CardContent>
                  </Card>

                  {/* Data List */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Current {type} ({manualData[type].length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="max-h-96 overflow-y-auto">
                      {renderDataTable(type)}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Data Summary */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Data Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(manualData).map(([type, data]) => (
              <div key={type} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{data.length}</div>
                <div className="text-sm text-gray-600 capitalize">{type}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadData;