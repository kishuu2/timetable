import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { mockTimetable, days, timeSlots } from '../utils/mockData';
import { format, addDays, startOfWeek, endOfWeek } from 'date-fns';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  User, 
  Download, 
  Filter,
  AlertTriangle,
  Search,
  RefreshCw,
  Eye,
  Settings,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  List,
  Printer,
  Share2,
  Bookmark,
  Bell
} from 'lucide-react';

const TimetableView = () => {
  const [selectedBatch, setSelectedBatch] = useState('CS-2021');
  const [selectedView, setSelectedView] = useState('weekly');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  const getCellContent = (day, timeSlot) => {
    const daySchedule = mockTimetable[day];
    return daySchedule ? daySchedule[timeSlot] : null;
  };

  const getCellStyle = (content) => {
    if (!content) return 'bg-gray-50 border-gray-200';
    if (content.isBreak) return 'bg-orange-50 border-orange-200';
    if (content.isSpecial) {
      if (content.type === 'holiday') return 'bg-red-50 border-red-200';
      if (content.type === 'seminar') return 'bg-yellow-50 border-yellow-200';
    }
    return 'bg-blue-50 border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer';
  };

  const getTextStyle = (content) => {
    if (!content) return 'text-gray-400';
    if (content.isBreak) return 'text-orange-700';
    if (content.isSpecial) {
      if (content.type === 'holiday') return 'text-red-700';
      if (content.type === 'seminar') return 'text-yellow-700';
    }
    return 'text-blue-900';
  };

  const filteredData = () => {
    // Filter logic based on search and filters
    let filtered = { ...mockTimetable };
    
    if (searchTerm || selectedFaculty !== 'all' || selectedRoom !== 'all' || selectedCourse !== 'all') {
      Object.keys(filtered).forEach(day => {
        Object.keys(filtered[day]).forEach(time => {
          const content = filtered[day][time];
          let shouldShow = true;

          if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            shouldShow = shouldShow && (
              content.subject?.toLowerCase().includes(searchLower) ||
              content.faculty?.toLowerCase().includes(searchLower) ||
              content.room?.toLowerCase().includes(searchLower) ||
              content.code?.toLowerCase().includes(searchLower)
            );
          }

          if (selectedFaculty !== 'all') {
            shouldShow = shouldShow && content.faculty === selectedFaculty;
          }

          if (selectedRoom !== 'all') {
            shouldShow = shouldShow && content.room === selectedRoom;
          }

          if (selectedCourse !== 'all') {
            shouldShow = shouldShow && content.code === selectedCourse;
          }

          if (!shouldShow && !content.isBreak) {
            filtered[day][time] = null;
          }
        });
      });
    }

    return filtered;
  };

  const navigateWeek = (direction) => {
    const newDate = addDays(selectedDate, direction * 7);
    setSelectedDate(newDate);
  };

  const getCurrentWeekRange = () => {
    const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
    const end = endOfWeek(selectedDate, { weekStartsOn: 1 });
    return `${format(start, 'MMM dd')} - ${format(end, 'MMM dd, yyyy')}`;
  };

  const renderGridView = () => (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl text-gray-800">
            <CalendarIcon className="w-5 h-5 mr-2 text-blue-600" />
            Weekly Timetable - {selectedBatch}
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek(-1)}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium px-3">{getCurrentWeekRange()}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek(1)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-4 text-left font-semibold text-gray-700 bg-gray-50 min-w-[120px]">
                  Time Slot
                </th>
                {days.map((day) => (
                  <th key={day} className="p-4 text-center font-semibold text-gray-700 bg-gray-50 min-w-[180px]">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((timeSlot) => (
                <tr key={timeSlot} className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-800 bg-gray-50 border-r border-gray-200">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-500" />
                      {timeSlot}
                    </div>
                  </td>
                  {days.map((day) => {
                    const content = getCellContent(day, timeSlot);
                    return (
                      <td key={`${day}-${timeSlot}`} className="p-2">
                        <div className={`min-h-[100px] p-3 rounded-lg border-2 ${getCellStyle(content)}`}>
                          {content ? (
                            <div className="space-y-2">
                              <div className={`font-semibold text-sm ${getTextStyle(content)}`}>
                                {content.subject}
                                {content.isSpecial && (
                                  <AlertTriangle className="inline w-4 h-4 ml-1" />
                                )}
                              </div>
                              {!content.isBreak && !content.isSpecial && (
                                <>
                                  <div className="flex items-center text-xs text-gray-600">
                                    <User className="w-3 h-3 mr-1" />
                                    {content.faculty}
                                  </div>
                                  <div className="flex items-center text-xs text-gray-600">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    {content.room}
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {content.code}
                                  </Badge>
                                </>
                              )}
                              {content.type === 'seminar' && (
                                <Badge className="bg-yellow-200 text-yellow-800 text-xs">
                                  Special Event
                                </Badge>
                              )}
                              {content.type === 'holiday' && (
                                <Badge className="bg-red-200 text-red-800 text-xs">
                                  Holiday
                                </Badge>
                              )}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                              Free Period
                            </div>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );

  const renderListView = () => (
    <div className="space-y-4">
      {days.map(day => (
        <Card key={day} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800">{day}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {timeSlots.map(timeSlot => {
              const content = getCellContent(day, timeSlot);
              if (!content) return null;
              
              return (
                <div key={timeSlot} className={`p-4 rounded-lg border ${getCellStyle(content)}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <div className="flex items-center text-sm font-medium text-gray-900">
                          <Clock className="w-4 h-4 mr-1" />
                          {timeSlot}
                        </div>
                        <div className={`font-semibold ${getTextStyle(content)}`}>
                          {content.subject}
                        </div>
                      </div>
                      {!content.isBreak && !content.isSpecial && (
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <User className="w-3 h-3 mr-1" />
                            {content.faculty}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {content.room}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {content.code}
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {content.isSpecial && (
                        <Badge className={
                          content.type === 'holiday' 
                            ? 'bg-red-200 text-red-800'
                            : 'bg-yellow-200 text-yellow-800'
                        }>
                          {content.type === 'holiday' ? 'Holiday' : 'Event'}
                        </Badge>
                      )}
                      <Button size="sm" variant="ghost">
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header with Advanced Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Timetable View</h1>
          <p className="text-gray-600 mt-1">Advanced schedule management with filtering and search</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search classes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-48 bg-white border-gray-200"
            />
          </div>
          
          {/* View Toggle */}
          <div className="flex border border-gray-200 rounded-lg bg-white">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="bg-white border-gray-200"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          
          {/* Actions */}
          <div className="flex space-x-2">
            <Button variant="outline" className="bg-white border-gray-200">
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Advanced Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Batch/Branch</label>
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger className="bg-white border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CS-2021">Computer Science 2021</SelectItem>
                    <SelectItem value="MATH-2021">Mathematics 2021</SelectItem>
                    <SelectItem value="PHY-2021">Physics 2021</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Faculty</label>
                <Select value={selectedFaculty} onValueChange={setSelectedFaculty}>
                  <SelectTrigger className="bg-white border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Faculty</SelectItem>
                    <SelectItem value="Dr. Rajesh Kumar">Dr. Rajesh Kumar</SelectItem>
                    <SelectItem value="Prof. Priya Sharma">Prof. Priya Sharma</SelectItem>
                    <SelectItem value="Dr. Anil Gupta">Dr. Anil Gupta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Room</label>
                <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                  <SelectTrigger className="bg-white border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rooms</SelectItem>
                    <SelectItem value="Room 101">Room 101</SelectItem>
                    <SelectItem value="Room 102">Room 102</SelectItem>
                    <SelectItem value="Lab A">Lab A</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Course</label>
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger className="bg-white border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="CS201">CS201</SelectItem>
                    <SelectItem value="MATH201">MATH201</SelectItem>
                    <SelectItem value="PHY301">PHY301</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Date Range</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start bg-white border-gray-200">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Pick date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Showing results for current filters</span>
                {(searchTerm || selectedFaculty !== 'all' || selectedRoom !== 'all' || selectedCourse !== 'all') && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedFaculty('all');
                      setSelectedRoom('all');
                      setSelectedCourse('all');
                    }}
                  >
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Clear Filters
                  </Button>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Bookmark className="w-3 h-3 mr-1" />
                  Save View
                </Button>
                <Button size="sm" variant="outline">
                  <Bell className="w-3 h-3 mr-1" />
                  Set Alerts
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Legend */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded"></div>
              <span className="text-sm text-gray-700">Regular Class</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-100 border border-orange-200 rounded"></div>
              <span className="text-sm text-gray-700">Break</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-100 border border-yellow-200 rounded"></div>
              <span className="text-sm text-gray-700">Seminar/Event</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-100 border border-red-200 rounded"></div>
              <span className="text-sm text-gray-700">Holiday</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-50 border border-gray-200 rounded"></div>
              <span className="text-sm text-gray-700">Free Period</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Timetable Display */}
      <Tabs value={selectedView} onValueChange={setSelectedView}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="mt-6">
          {viewMode === 'grid' ? renderGridView() : renderListView()}
        </TabsContent>

        <TabsContent value="daily" className="mt-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Daily View - {format(selectedDate, 'EEEE, MMMM dd, yyyy')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {timeSlots.map(timeSlot => {
                  const content = getCellContent(format(selectedDate, 'EEEE'), timeSlot);
                  return (
                    <div key={timeSlot} className={`p-4 rounded-lg border-2 ${getCellStyle(content)}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center text-sm font-medium">
                            <Clock className="w-4 h-4 mr-1" />
                            {timeSlot}
                          </div>
                          {content && (
                            <div className={`font-semibold ${getTextStyle(content)}`}>
                              {content.subject}
                            </div>
                          )}
                        </div>
                        {content && !content.isBreak && !content.isSpecial && (
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <User className="w-3 h-3 mr-1" />
                              {content.faculty}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {content.room}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="mt-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Monthly Overview - {format(selectedDate, 'MMMM yyyy')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-500">
                <CalendarIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">Monthly calendar view coming soon</p>
                <p className="text-sm">View entire month's schedule at a glance</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Classes</p>
                <p className="text-2xl font-bold text-gray-900">32</p>
              </div>
              <CalendarIcon className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Special Events</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Free Periods</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Room Utilization</p>
                <p className="text-2xl font-bold text-gray-900">85%</p>
              </div>
              <MapPin className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TimetableView;