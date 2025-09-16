import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { todaySchedule, mockTimetable, days } from '../utils/mockData';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Smartphone
} from 'lucide-react';

const StudentView = () => {
  const [currentView, setCurrentView] = useState('today');
  const [selectedDay, setSelectedDay] = useState('Monday');

  const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const isCurrentClass = (timeSlot) => {
    const currentTime = getCurrentTime();
    const [startTime] = timeSlot.split('-');
    return currentTime >= startTime;
  };

  const getNextClass = () => {
    const currentTime = getCurrentTime();
    return todaySchedule.find(cls => {
      const [startTime] = cls.time.split('-');
      return currentTime < startTime && !cls.isBreak;
    });
  };

  const renderTodaySchedule = () => (
    <div className="space-y-6">
      {/* Header with current time */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Today's Schedule</h2>
        <div className="flex items-center justify-center space-x-2 text-gray-600">
          <Clock className="w-4 h-4" />
          <span className="text-lg">{getCurrentTime()}</span>
        </div>
      </div>

      {/* Next Class Alert */}
      {getNextClass() && (
        <Card className="bg-blue-50 border-blue-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div>
                <p className="font-semibold text-blue-900">Next Class</p>
                <p className="text-blue-700">{getNextClass().subject} at {getNextClass().time.split('-')[0]}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Today's Classes */}
      <div className="space-y-3">
        {todaySchedule.map((cls, index) => (
          <Card 
            key={index} 
            className={`transition-all duration-300 ${
              cls.isBreak 
                ? 'bg-orange-50 border-orange-200' 
                : isCurrentClass(cls.time)
                ? 'bg-green-50 border-green-300 shadow-md'
                : 'bg-white border-gray-200 hover:shadow-md'
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    cls.isBreak ? 'bg-orange-200' : 'bg-blue-100'
                  }`}>
                    {cls.isBreak ? (
                      <Clock className="w-5 h-5 text-orange-600" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <h3 className={`font-semibold ${
                      cls.isBreak ? 'text-orange-800' : 'text-gray-900'
                    }`}>
                      {cls.subject}
                    </h3>
                    {!cls.isBreak && (
                      <>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <User className="w-3 h-3 mr-1" />
                          {cls.faculty}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="w-3 h-3 mr-1" />
                          {cls.room}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{cls.time}</p>
                  {!cls.isBreak && (
                    <Badge variant="outline" className="mt-1">
                      {cls.code}
                    </Badge>
                  )}
                  {isCurrentClass(cls.time) && !cls.isBreak && (
                    <Badge className="mt-1 bg-green-200 text-green-800">
                      Current
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderWeeklySchedule = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Weekly Schedule</h2>
        <p className="text-gray-600">Complete week overview</p>
      </div>

      {/* Day Navigation */}
      <div className="flex items-center justify-center space-x-2">
        <button
          onClick={() => {
            const currentIndex = days.indexOf(selectedDay);
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : days.length - 1;
            setSelectedDay(days[prevIndex]);
          }}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        
        <div className="grid grid-cols-3 gap-2">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedDay === day
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => {
            const currentIndex = days.indexOf(selectedDay);
            const nextIndex = currentIndex < days.length - 1 ? currentIndex + 1 : 0;
            setSelectedDay(days[nextIndex]);
          }}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Selected Day Schedule */}
      <div>
        <h3 className="font-semibold text-lg text-gray-900 mb-4 text-center">{selectedDay}</h3>
        <div className="space-y-3">
          {Object.entries(mockTimetable[selectedDay] || {}).map(([time, cls]) => (
            <Card 
              key={time} 
              className={`${
                cls.isBreak 
                  ? 'bg-orange-50 border-orange-200' 
                  : cls.isSpecial
                  ? cls.type === 'holiday' 
                    ? 'bg-red-50 border-red-200'
                    : 'bg-yellow-50 border-yellow-200'
                  : 'bg-white border-gray-200'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      cls.isBreak 
                        ? 'bg-orange-200' 
                        : cls.isSpecial
                        ? cls.type === 'holiday'
                          ? 'bg-red-200'
                          : 'bg-yellow-200'
                        : 'bg-blue-100'
                    }`}>
                      <BookOpen className={`w-5 h-5 ${
                        cls.isBreak 
                          ? 'text-orange-600' 
                          : cls.isSpecial
                          ? cls.type === 'holiday'
                            ? 'text-red-600'
                            : 'text-yellow-600'
                          : 'text-blue-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{cls.subject}</h3>
                      {!cls.isBreak && !cls.isSpecial && (
                        <>
                          <div className="flex items-center text-sm text-gray-600 mt-1">
                            <User className="w-3 h-3 mr-1" />
                            {cls.faculty}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <MapPin className="w-3 h-3 mr-1" />
                            {cls.room}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{time}</p>
                    {!cls.isBreak && !cls.isSpecial && (
                      <Badge variant="outline" className="mt-1">
                        {cls.code}
                      </Badge>
                    )}
                    {cls.isSpecial && (
                      <Badge className={`mt-1 ${
                        cls.type === 'holiday' 
                          ? 'bg-red-200 text-red-800'
                          : 'bg-yellow-200 text-yellow-800'
                      }`}>
                        {cls.type === 'holiday' ? 'Holiday' : 'Event'}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-3">
            <Smartphone className="w-6 h-6 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Student Portal</h1>
          <p className="text-gray-600">Your personalized schedule</p>
        </div>

        {/* View Toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            onClick={() => setCurrentView('today')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              currentView === 'today'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Today's Schedule
          </button>
          <button
            onClick={() => setCurrentView('weekly')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              currentView === 'weekly'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Weekly View
          </button>
        </div>

        {/* Content */}
        {currentView === 'today' ? renderTodaySchedule() : renderWeeklySchedule()}
      </div>
    </div>
  );
};

export default StudentView;