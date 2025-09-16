import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '../hooks/use-toast';
import { format } from 'date-fns';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  BookOpen,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Plus,
  Edit,
  Trash2,
  RefreshCw,
  Bell,
  Megaphone,
  Coffee,
  GraduationCap,
  Settings
} from 'lucide-react';

const ManageChanges = () => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedChange, setSelectedChange] = useState(null);

  const [changes, setChanges] = useState([
    {
      id: 1,
      type: 'seminar',
      title: 'AI in Education Seminar',
      date: '2024-01-15',
      time: '14:00-16:00',
      room: 'Auditorium',
      speaker: 'Dr. Sarah Wilson',
      description: 'Guest lecture on artificial intelligence applications in modern education',
      status: 'scheduled',
      affectedClasses: ['CS201', 'MATH301'],
      notificationSent: true
    },
    {
      id: 2,
      type: 'holiday',
      title: 'Republic Day',
      date: '2024-01-26',
      time: 'All Day',
      room: '',
      description: 'National Holiday - All classes suspended',
      status: 'confirmed',
      affectedClasses: ['All'],
      notificationSent: true
    },
    {
      id: 3,
      type: 'reschedule',
      title: 'Physics Lab Rescheduled',
      date: '2024-01-18',
      time: '10:00-12:00',
      originalTime: '14:00-16:00',
      room: 'Lab B',
      faculty: 'Dr. Anil Gupta',
      reason: 'Equipment maintenance in afternoon slot',
      status: 'pending',
      affectedClasses: ['PHY301L'],
      notificationSent: false
    },
    {
      id: 4,
      type: 'cancellation',
      title: 'English Literature Cancelled',
      date: '2024-01-20',
      time: '11:00-12:00',
      room: 'Room 202',
      faculty: 'Dr. Vikram Singh',
      reason: 'Faculty illness',
      status: 'confirmed',
      affectedClasses: ['ENG201'],
      notificationSent: true,
      makeup: '2024-01-22 15:00-16:00'
    }
  ]);

  const [newChange, setNewChange] = useState({
    type: 'seminar',
    title: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '',
    room: '',
    description: '',
    speaker: '',
    faculty: '',
    reason: '',
    affectedClasses: []
  });

  const changeTypes = [
    { value: 'seminar', label: 'Seminar/Event', icon: Megaphone, color: 'bg-blue-500' },
    { value: 'holiday', label: 'Holiday', icon: Coffee, color: 'bg-red-500' },
    { value: 'reschedule', label: 'Reschedule Class', icon: RefreshCw, color: 'bg-yellow-500' },
    { value: 'cancellation', label: 'Cancel Class', icon: AlertTriangle, color: 'bg-orange-500' }
  ];

  const rooms = [
    'Room 101', 'Room 102', 'Room 201', 'Room 202', 
    'Lab A', 'Lab B', 'Auditorium', 'Seminar Hall'
  ];

  const courses = [
    'CS201 - Data Structures',
    'MATH201 - Calculus II',
    'PHY301 - Quantum Physics',
    'CHEM201 - Organic Chemistry',
    'ENG201 - English Literature',
    'HIST201 - Modern History'
  ];

  const faculty = [
    'Dr. Rajesh Kumar',
    'Prof. Priya Sharma',
    'Dr. Anil Gupta',
    'Prof. Sunita Verma',
    'Dr. Vikram Singh',
    'Prof. Meera Jain'
  ];

  const addChange = () => {
    if (!newChange.title || !newChange.date || !newChange.time) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    const change = {
      ...newChange,
      id: Date.now(),
      status: 'pending',
      notificationSent: false
    };

    setChanges(prev => [change, ...prev]);
    setNewChange({
      type: 'seminar',
      title: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      time: '',
      room: '',
      description: '',
      speaker: '',
      faculty: '',
      reason: '',
      affectedClasses: []
    });

    toast({
      title: "Change Added",
      description: "Schedule change has been added successfully",
    });
  };

  const updateChangeStatus = (id, status) => {
    setChanges(prev => prev.map(change => 
      change.id === id ? { ...change, status } : change
    ));

    toast({
      title: "Status Updated",
      description: `Change status updated to ${status}`,
    });
  };

  const sendNotification = (id) => {
    setChanges(prev => prev.map(change => 
      change.id === id ? { ...change, notificationSent: true } : change
    ));

    toast({
      title: "Notification Sent",
      description: "All affected students and faculty have been notified",
    });
  };

  const deleteChange = (id) => {
    setChanges(prev => prev.filter(change => change.id !== id));
    toast({
      title: "Change Deleted",
      description: "Schedule change has been removed",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    const typeConfig = changeTypes.find(t => t.value === type);
    return typeConfig ? typeConfig.icon : Settings;
  };

  const getTypeColor = (type) => {
    const typeConfig = changeTypes.find(t => t.value === type);
    return typeConfig ? typeConfig.color : 'bg-gray-500';
  };

  const renderChangeCard = (change) => {
    const Icon = getTypeIcon(change.type);
    
    return (
      <Card key={change.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${getTypeColor(change.type)}`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{change.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-1" />
                    {format(new Date(change.date), 'MMM dd, yyyy')}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {change.time}
                  </div>
                  {change.room && (
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {change.room}
                    </div>
                  )}
                </div>
                {change.description && (
                  <p className="text-sm text-gray-600 mb-3">{change.description}</p>
                )}
                
                {/* Additional Info */}
                <div className="space-y-2">
                  {change.speaker && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-1" />
                      Speaker: {change.speaker}
                    </div>
                  )}
                  {change.faculty && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-1" />
                      Faculty: {change.faculty}
                    </div>
                  )}
                  {change.reason && (
                    <div className="flex items-center text-sm text-gray-600">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      Reason: {change.reason}
                    </div>
                  )}
                  {change.originalTime && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      Original Time: {change.originalTime}
                    </div>
                  )}
                  {change.makeup && (
                    <div className="flex items-center text-sm text-green-600">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Makeup: {change.makeup}
                    </div>
                  )}
                </div>

                {/* Affected Classes */}
                {change.affectedClasses && change.affectedClasses.length > 0 && (
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-1">
                      {change.affectedClasses.map((cls, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {cls}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge className={getStatusColor(change.status)}>
                {change.status}
              </Badge>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              {change.status === 'pending' && (
                <>
                  <Button 
                    size="sm" 
                    onClick={() => updateChangeStatus(change.id, 'confirmed')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Confirm
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => updateChangeStatus(change.id, 'cancelled')}
                  >
                    Cancel
                  </Button>
                </>
              )}
              
              {!change.notificationSent && (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => sendNotification(change.id)}
                >
                  <Bell className="w-3 h-3 mr-1" />
                  Notify
                </Button>
              )}
            </div>

            <div className="flex items-center space-x-1">
              {change.notificationSent && (
                <Badge variant="outline" className="text-green-600 border-green-300">
                  <Bell className="w-3 h-3 mr-1" />
                  Notified
                </Badge>
              )}
              
              <Button size="sm" variant="ghost">
                <Edit className="w-3 h-3" />
              </Button>
              
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => deleteChange(change.id)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Changes</h1>
          <p className="text-gray-600 mt-1">Handle schedule modifications, events, and notifications</p>
        </div>
        
        <Button onClick={() => setShowAddModal(!showAddModal)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Change
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Changes', value: changes.length, color: 'text-blue-600' },
          { label: 'Pending', value: changes.filter(c => c.status === 'pending').length, color: 'text-yellow-600' },
          { label: 'Confirmed', value: changes.filter(c => c.status === 'confirmed').length, color: 'text-green-600' },
          { label: 'This Week', value: changes.filter(c => new Date(c.date) >= new Date()).length, color: 'text-purple-600' }
        ].map((stat, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Add Change Form */}
        {showAddModal && (
          <div className="lg:col-span-1">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2 text-blue-600" />
                  Add New Change
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Change Type</Label>
                  <Select value={newChange.type} onValueChange={(value) => 
                    setNewChange(prev => ({ ...prev, type: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {changeTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={newChange.title}
                    onChange={(e) => setNewChange(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter title..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={newChange.date}
                    onChange={(e) => setNewChange(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    value={newChange.time}
                    onChange={(e) => setNewChange(prev => ({ ...prev, time: e.target.value }))}
                    placeholder="09:00-10:00"
                  />
                </div>

                {newChange.type !== 'holiday' && (
                  <div className="space-y-2">
                    <Label>Room</Label>
                    <Select value={newChange.room} onValueChange={(value) => 
                      setNewChange(prev => ({ ...prev, room: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select room" />
                      </SelectTrigger>
                      <SelectContent>
                        {rooms.map(room => (
                          <SelectItem key={room} value={room}>
                            {room}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {newChange.type === 'seminar' && (
                  <div className="space-y-2">
                    <Label>Speaker</Label>
                    <Input
                      value={newChange.speaker}
                      onChange={(e) => setNewChange(prev => ({ ...prev, speaker: e.target.value }))}
                      placeholder="Speaker name..."
                    />
                  </div>
                )}

                {(newChange.type === 'reschedule' || newChange.type === 'cancellation') && (
                  <>
                    <div className="space-y-2">
                      <Label>Faculty</Label>
                      <Select value={newChange.faculty} onValueChange={(value) => 
                        setNewChange(prev => ({ ...prev, faculty: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue placeholder="Select faculty" />
                        </SelectTrigger>
                        <SelectContent>
                          {faculty.map(f => (
                            <SelectItem key={f} value={f}>
                              {f}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Reason</Label>
                      <Textarea
                        value={newChange.reason}
                        onChange={(e) => setNewChange(prev => ({ ...prev, reason: e.target.value }))}
                        placeholder="Reason for change..."
                        rows={2}
                      />
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={newChange.description}
                    onChange={(e) => setNewChange(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Additional details..."
                    rows={3}
                  />
                </div>

                <div className="flex space-x-2">
                  <Button onClick={addChange} className="flex-1">
                    Add Change
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Changes List */}
        <div className={showAddModal ? "lg:col-span-3" : "lg:col-span-4"}>
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All Changes</TabsTrigger>
              <TabsTrigger value="seminar">Seminars</TabsTrigger>
              <TabsTrigger value="holiday">Holidays</TabsTrigger>
              <TabsTrigger value="reschedule">Reschedules</TabsTrigger>
              <TabsTrigger value="cancellation">Cancellations</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {changes.map(change => renderChangeCard(change))}
            </TabsContent>

            {changeTypes.map(type => (
              <TabsContent key={type.value} value={type.value} className="space-y-4">
                {changes
                  .filter(change => change.type === type.value)
                  .map(change => renderChangeCard(change))
                }
                {changes.filter(change => change.type === type.value).length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <type.icon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No {type.label.toLowerCase()} found</p>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ManageChanges;