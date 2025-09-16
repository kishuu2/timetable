import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useToast } from '../hooks/use-toast';
import { format, addDays } from 'date-fns';
import { 
  Bot, 
  Settings, 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  BookOpen,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Loader2,
  Play,
  RotateCcw,
  Download,
  Eye,
  Zap
} from 'lucide-react';

const GenerateTimetable = ({ setActiveTab }) => {
  const { toast } = useToast();
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generationStep, setGenerationStep] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(addDays(new Date(), 90));
  const [conflicts, setConflicts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const [settings, setSettings] = useState({
    semester: 'spring-2024',
    batch: 'cs-2021',
    maxClassesPerDay: 6,
    lunchBreakStart: '12:00',
    lunchBreakEnd: '13:00',
    workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
    prioritizeCoreCourses: true,
    avoidBackToBackLabs: true,
    distributeFaculty: true,
    optimizeRoomUsage: true,
    considerFacultyPreferences: true
  });

  const batches = [
    { value: 'cs-2021', label: 'Computer Science 2021' },
    { value: 'cs-2022', label: 'Computer Science 2022' },
    { value: 'math-2021', label: 'Mathematics 2021' },
    { value: 'phy-2021', label: 'Physics 2021' }
  ];

  const semesters = [
    { value: 'spring-2024', label: 'Spring 2024' },
    { value: 'fall-2023', label: 'Fall 2023' },
    { value: 'summer-2024', label: 'Summer 2024' }
  ];

  const workingDaysOptions = [
    { id: 'monday', label: 'Monday' },
    { id: 'tuesday', label: 'Tuesday' },
    { id: 'wednesday', label: 'Wednesday' },
    { id: 'thursday', label: 'Thursday' },
    { id: 'friday', label: 'Friday' },
    { id: 'saturday', label: 'Saturday' }
  ];

  const generateTimetable = async () => {
    setGenerating(true);
    setProgress(0);
    setConflicts([]);
    setSuggestions([]);

    const steps = [
      'Analyzing course requirements...',
      'Checking faculty availability...',
      'Optimizing room allocations...',
      'Resolving scheduling conflicts...',
      'Applying AI optimizations...',
      'Generating final timetable...',
      'Validating schedule integrity...',
      'Finalizing timetable...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setProgress(((i + 1) / steps.length) * 100);
    }

    // Simulate some conflicts and suggestions
    setConflicts([
      {
        type: 'room_conflict',
        message: 'Room 101 double booked on Monday 10:00-11:00',
        severity: 'high',
        suggestion: 'Move Calculus II to Room 102'
      },
      {
        type: 'faculty_conflict',
        message: 'Dr. Rajesh Kumar has overlapping classes',
        severity: 'medium',
        suggestion: 'Reschedule Data Structures to Thursday'
      }
    ]);

    setSuggestions([
      'Consider adding 15-minute breaks between consecutive classes',
      'Physics Lab could be better scheduled in the morning',
      'Faculty workload is well distributed across the week'
    ]);

    setGenerating(false);
    
    toast({
      title: "Timetable Generated Successfully!",
      description: "AI has created an optimized schedule with minimal conflicts",
    });
  };

  const handleWorkingDayChange = (dayId, checked) => {
    setSettings(prev => ({
      ...prev,
      workingDays: checked 
        ? [...prev.workingDays, dayId]
        : prev.workingDays.filter(day => day !== dayId)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Generate Timetable</h1>
        <p className="text-gray-600 mt-1">Create AI-optimized schedules with intelligent conflict resolution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Settings Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Basic Settings */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2 text-blue-600" />
                Basic Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Semester</Label>
                  <Select value={settings.semester} onValueChange={(value) => 
                    setSettings(prev => ({ ...prev, semester: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {semesters.map(sem => (
                        <SelectItem key={sem.value} value={sem.value}>
                          {sem.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Batch/Branch</Label>
                  <Select value={settings.batch} onValueChange={(value) => 
                    setSettings(prev => ({ ...prev, batch: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {batches.map(batch => (
                        <SelectItem key={batch.value} value={batch.value}>
                          {batch.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Max Classes Per Day</Label>
                  <Input
                    type="number"
                    value={settings.maxClassesPerDay}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      maxClassesPerDay: parseInt(e.target.value) 
                    }))}
                    min="4"
                    max="8"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Total Classes per Week</Label>
                  <Input
                    type="number"
                    defaultValue="32"
                    min="20"
                    max="40"
                  />
                </div>
              </div>

              {/* Date Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Semester Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Semester End Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Lunch Break Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lunch Break Start</Label>
                  <Input
                    type="time"
                    value={settings.lunchBreakStart}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      lunchBreakStart: e.target.value 
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Lunch Break End</Label>
                  <Input
                    type="time"
                    value={settings.lunchBreakEnd}
                    onChange={(e) => setSettings(prev => ({ 
                      ...prev, 
                      lunchBreakEnd: e.target.value 
                    }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Working Days */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2 text-green-600" />
                Working Days
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {workingDaysOptions.map(day => (
                  <div key={day.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={day.id}
                      checked={settings.workingDays.includes(day.id)}
                      onCheckedChange={(checked) => handleWorkingDayChange(day.id, checked)}
                    />
                    <Label htmlFor={day.id}>{day.label}</Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Optimization Settings */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bot className="w-5 h-5 mr-2 text-purple-600" />
                AI Optimization Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: 'prioritizeCoreCourses', label: 'Prioritize Core Courses', desc: 'Schedule important courses in optimal time slots' },
                { key: 'avoidBackToBackLabs', label: 'Avoid Back-to-Back Labs', desc: 'Prevent consecutive lab sessions' },
                { key: 'distributeFaculty', label: 'Distribute Faculty Load', desc: 'Evenly distribute teaching load across faculty' },
                { key: 'optimizeRoomUsage', label: 'Optimize Room Usage', desc: 'Maximize room utilization efficiency' },
                { key: 'considerFacultyPreferences', label: 'Faculty Preferences', desc: 'Consider faculty preferred time slots' }
              ].map(option => (
                <div key={option.key} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Checkbox
                    id={option.key}
                    checked={settings[option.key]}
                    onCheckedChange={(checked) => setSettings(prev => ({ 
                      ...prev, 
                      [option.key]: checked 
                    }))}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label htmlFor={option.key} className="font-medium">{option.label}</Label>
                    <p className="text-sm text-gray-600 mt-1">{option.desc}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Generation Panel */}
        <div className="space-y-6">
          
          {/* Generate Button */}
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bot className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Timetable Generator</h3>
              <p className="text-gray-600 mb-6">Generate optimized schedules using advanced AI algorithms</p>
              
              {!generating ? (
                <Button 
                  onClick={generateTimetable}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12"
                  size="lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Generate Timetable
                </Button>
              ) : (
                <div className="space-y-4">
                  <Button disabled className="w-full h-12">
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating...
                  </Button>
                  <div className="space-y-2">
                    <Progress value={progress} className="h-2" />
                    <p className="text-sm text-gray-600">{generationStep}</p>
                    <p className="text-xs text-gray-500">{Math.round(progress)}% Complete</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: Users, label: 'Students', value: '150', color: 'text-blue-600' },
                { icon: BookOpen, label: 'Courses', value: '12', color: 'text-green-600' },
                { icon: Users, label: 'Faculty', value: '8', color: 'text-purple-600' },
                { icon: MapPin, label: 'Rooms', value: '6', color: 'text-orange-600' }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                      <span className="text-sm text-gray-700">{stat.label}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{stat.value}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => setActiveTab('view')}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Current
            </Button>
            <Button variant="outline" className="w-full">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {(conflicts.length > 0 || suggestions.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Conflicts */}
          {conflicts.length > 0 && (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-red-700">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Scheduling Conflicts ({conflicts.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {conflicts.map((conflict, index) => (
                  <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-red-800">{conflict.message}</p>
                        <p className="text-xs text-red-600 mt-1">💡 {conflict.suggestion}</p>
                      </div>
                      <Badge variant="outline" className={`ml-2 ${
                        conflict.severity === 'high' ? 'border-red-400 text-red-700' : 'border-yellow-400 text-yellow-700'
                      }`}>
                        {conflict.severity}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <Zap className="w-5 h-5 mr-2" />
                  AI Suggestions ({suggestions.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">{suggestion}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Success Actions */}
      {progress === 100 && !generating && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Timetable Generated Successfully!</h3>
                  <p className="text-sm text-gray-600">Your optimized schedule is ready for review</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={() => setActiveTab('view')}>
                  <Eye className="w-4 h-4 mr-2" />
                  View Timetable
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GenerateTimetable;