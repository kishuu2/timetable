import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useToast } from '../hooks/use-toast';
import { 
  Download, 
  Share2, 
  FileText, 
  FileSpreadsheet,
  Printer,
  Mail,
  MessageSquare,
  Link2,
  QrCode,
  Calendar,
  Users,
  Settings,
  CheckCircle,
  Clock,
  Globe
} from 'lucide-react';

const ExportShare = () => {
  const { toast } = useToast();
  const [exportProgress, setExportProgress] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [qrCode, setQrCode] = useState('');

  const [exportSettings, setExportSettings] = useState({
    format: 'pdf',
    batch: 'cs-2021',
    dateRange: 'current-week',
    includeBreaks: true,
    includeFaculty: true,
    includeRooms: true,
    includeHolidays: true,
    customTitle: 'Weekly Timetable',
    headerInfo: true,
    colorCoded: true,
    compactView: false
  });

  const [shareSettings, setShareSettings] = useState({
    method: 'email',
    recipients: '',
    message: 'Please find the attached timetable for your reference.',
    publicLink: false,
    password: '',
    expiry: '7-days',
    allowDownload: true,
    allowPrint: true
  });

  const exportFormats = [
    { value: 'pdf', label: 'PDF Document', icon: FileText, desc: 'High-quality printable format' },
    { value: 'excel', label: 'Excel Spreadsheet', icon: FileSpreadsheet, desc: 'Editable spreadsheet format' },
    { value: 'csv', label: 'CSV Data', icon: FileSpreadsheet, desc: 'Raw data for analysis' },
    { value: 'image', label: 'PNG Image', icon: FileText, desc: 'Web-friendly image format' },
    { value: 'calendar', label: 'Calendar File (.ics)', icon: Calendar, desc: 'Import to calendar apps' }
  ];

  const shareMethods = [
    { value: 'email', label: 'Email', icon: Mail, desc: 'Send via email to multiple recipients' },
    { value: 'whatsapp', label: 'WhatsApp', icon: MessageSquare, desc: 'Share through WhatsApp' },
    { value: 'link', label: 'Public Link', icon: Link2, desc: 'Generate shareable web link' },
    { value: 'qr', label: 'QR Code', icon: QrCode, desc: 'Create QR code for easy access' }
  ];

  const batches = [
    { value: 'cs-2021', label: 'Computer Science 2021' },
    { value: 'cs-2022', label: 'Computer Science 2022' },
    { value: 'math-2021', label: 'Mathematics 2021' },
    { value: 'phy-2021', label: 'Physics 2021' },
    { value: 'all', label: 'All Batches' }
  ];

  const dateRanges = [
    { value: 'current-week', label: 'Current Week' },
    { value: 'next-week', label: 'Next Week' },
    { value: 'current-month', label: 'Current Month' },
    { value: 'semester', label: 'Full Semester' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const exportTimetable = async () => {
    setExporting(true);
    setExportProgress(0);

    const steps = [
      'Preparing timetable data...',
      'Applying formatting...',
      'Generating document...',
      'Optimizing file size...',
      'Finalizing export...'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setExportProgress(((i + 1) / steps.length) * 100);
    }

    setExporting(false);
    
    toast({
      title: "Export Successful!",
      description: `Timetable exported as ${exportSettings.format.toUpperCase()}`,
    });

    // Simulate file download
    const filename = `timetable_${exportSettings.batch}_${Date.now()}.${exportSettings.format}`;
    console.log(`Downloading: ${filename}`);
  };

  const generateShareLink = () => {
    const link = `https://timetable.college.edu/share/${Math.random().toString(36).substr(2, 10)}`;
    setShareLink(link);
    
    toast({
      title: "Share Link Generated",
      description: "Public link created successfully",
    });
  };

  const generateQRCode = () => {
    // Simulate QR code generation
    setQrCode(`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==`);
    
    toast({
      title: "QR Code Generated",
      description: "QR code created for easy sharing",
    });
  };

  const sendNotification = () => {
    if (!shareSettings.recipients) {
      toast({
        title: "Error",
        description: "Please enter recipient email addresses",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Notification Sent",
      description: `Timetable shared with ${shareSettings.recipients.split(',').length} recipients`,
    });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Link copied to clipboard",
    });
  };

  const recentExports = [
    { name: 'CS_2021_Weekly.pdf', date: '2024-01-15', size: '2.3 MB', downloads: 45 },
    { name: 'Math_2021_Monthly.xlsx', date: '2024-01-14', size: '1.8 MB', downloads: 23 },
    { name: 'All_Batches_Semester.pdf', date: '2024-01-13', size: '5.2 MB', downloads: 67 },
    { name: 'PHY_2021_Current.csv', date: '2024-01-12', size: '0.5 MB', downloads: 12 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Export & Share</h1>
        <p className="text-gray-600 mt-1">Export timetables and share with students and faculty</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Export Section */}
        <div className="lg:col-span-2 space-y-6">
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Download className="w-5 h-5 mr-2 text-blue-600" />
                Export Timetable
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Format Selection */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Export Format</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {exportFormats.map(format => {
                    const Icon = format.icon;
                    return (
                      <div
                        key={format.value}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          exportSettings.format === format.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setExportSettings(prev => ({ ...prev, format: format.value }))}
                      >
                        <div className="flex items-start space-x-3">
                          <Icon className={`w-5 h-5 mt-0.5 ${
                            exportSettings.format === format.value ? 'text-blue-600' : 'text-gray-500'
                          }`} />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{format.label}</div>
                            <div className="text-sm text-gray-600">{format.desc}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Export Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Batch/Branch</Label>
                  <Select value={exportSettings.batch} onValueChange={(value) => 
                    setExportSettings(prev => ({ ...prev, batch: value }))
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
                  <Label>Date Range</Label>
                  <Select value={exportSettings.dateRange} onValueChange={(value) => 
                    setExportSettings(prev => ({ ...prev, dateRange: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {dateRanges.map(range => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Custom Title</Label>
                  <Input
                    value={exportSettings.customTitle}
                    onChange={(e) => setExportSettings(prev => ({ 
                      ...prev, 
                      customTitle: e.target.value 
                    }))}
                    placeholder="Enter document title..."
                  />
                </div>
              </div>

              {/* Include Options */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Include in Export</Label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: 'includeBreaks', label: 'Lunch Breaks' },
                    { key: 'includeFaculty', label: 'Faculty Names' },
                    { key: 'includeRooms', label: 'Room Numbers' },
                    { key: 'includeHolidays', label: 'Holidays/Events' },
                    { key: 'headerInfo', label: 'Header Information' },
                    { key: 'colorCoded', label: 'Color Coding' }
                  ].map(option => (
                    <div key={option.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.key}
                        checked={exportSettings[option.key]}
                        onCheckedChange={(checked) => setExportSettings(prev => ({ 
                          ...prev, 
                          [option.key]: checked 
                        }))}
                      />
                      <Label htmlFor={option.key}>{option.label}</Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Export Button */}
              <div className="pt-4 border-t border-gray-200">
                {!exporting ? (
                  <Button 
                    onClick={exportTimetable}
                    className="w-full bg-blue-600 hover:bg-blue-700 h-12"
                    size="lg"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Export Timetable
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <Button disabled className="w-full h-12">
                      <Clock className="w-5 h-5 mr-2" />
                      Exporting...
                    </Button>
                    <Progress value={exportProgress} className="h-2" />
                    <p className="text-sm text-gray-600 text-center">
                      {Math.round(exportProgress)}% Complete
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Share Section */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Share2 className="w-5 h-5 mr-2 text-green-600" />
                Share Timetable
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Share Methods */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Sharing Method</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {shareMethods.map(method => {
                    const Icon = method.icon;
                    return (
                      <div
                        key={method.value}
                        className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                          shareSettings.method === method.value
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setShareSettings(prev => ({ ...prev, method: method.value }))}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`w-4 h-4 ${
                            shareSettings.method === method.value ? 'text-green-600' : 'text-gray-500'
                          }`} />
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900">{method.label}</div>
                            <div className="text-xs text-gray-600">{method.desc}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Share Settings based on method */}
              {shareSettings.method === 'email' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Recipients (comma-separated emails)</Label>
                    <Textarea
                      value={shareSettings.recipients}
                      onChange={(e) => setShareSettings(prev => ({ 
                        ...prev, 
                        recipients: e.target.value 
                      }))}
                      placeholder="student1@college.edu, faculty@college.edu"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea
                      value={shareSettings.message}
                      onChange={(e) => setShareSettings(prev => ({ 
                        ...prev, 
                        message: e.target.value 
                      }))}
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {shareSettings.method === 'link' && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="publicLink"
                      checked={shareSettings.publicLink}
                      onCheckedChange={(checked) => setShareSettings(prev => ({ 
                        ...prev, 
                        publicLink: checked 
                      }))}
                    />
                    <Label htmlFor="publicLink">Make link publicly accessible</Label>
                  </div>
                  
                  {shareLink && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <Label>Share Link</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <Input value={shareLink} readOnly className="flex-1" />
                        <Button 
                          size="sm" 
                          onClick={() => copyToClipboard(shareLink)}
                        >
                          Copy
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {shareSettings.method === 'qr' && qrCode && (
                <div className="text-center">
                  <div className="inline-block p-4 bg-white border rounded-lg">
                    <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Scan to access timetable</p>
                </div>
              )}

              {/* Share Actions */}
              <div className="flex space-x-2">
                {shareSettings.method === 'email' && (
                  <Button onClick={sendNotification} className="flex-1 bg-green-600 hover:bg-green-700">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                )}
                
                {shareSettings.method === 'link' && (
                  <Button onClick={generateShareLink} className="flex-1 bg-green-600 hover:bg-green-700">
                    <Link2 className="w-4 h-4 mr-2" />
                    Generate Link
                  </Button>
                )}
                
                {shareSettings.method === 'qr' && (
                  <Button onClick={generateQRCode} className="flex-1 bg-green-600 hover:bg-green-700">
                    <QrCode className="w-4 h-4 mr-2" />
                    Generate QR
                  </Button>
                )}
                
                {shareSettings.method === 'whatsapp' && (
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Share WhatsApp
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Recent Exports */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Recent Exports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentExports.map((file, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900">{file.name}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                        <span>{file.date}</span>
                        <span>•</span>
                        <span>{file.size}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{file.downloads} downloads</p>
                      <Button size="sm" variant="ghost" className="h-6 px-2 mt-1">
                        <Download className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Export Statistics */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Export Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Total Exports', value: '147', icon: Download },
                { label: 'This Month', value: '23', icon: Calendar },
                { label: 'Shared Links', value: '8', icon: Link2 },
                { label: 'Email Shares', value: '45', icon: Mail }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{stat.label}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{stat.value}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Printer className="w-4 h-4 mr-2" />
                Print Current Week
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Bulk Email All Students
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Export Templates
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ExportShare;