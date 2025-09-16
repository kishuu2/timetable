// Mock data for the Timetable Generator System

export const mockFaculty = [
  { id: 1, name: "Dr. Rajesh Kumar", department: "Computer Science", email: "rajesh.kumar@college.edu" },
  { id: 2, name: "Prof. Priya Sharma", department: "Mathematics", email: "priya.sharma@college.edu" },
  { id: 3, name: "Dr. Anil Gupta", department: "Physics", email: "anil.gupta@college.edu" },
  { id: 4, name: "Prof. Sunita Verma", department: "Chemistry", email: "sunita.verma@college.edu" },
  { id: 5, name: "Dr. Vikram Singh", department: "English", email: "vikram.singh@college.edu" },
  { id: 6, name: "Prof. Meera Jain", department: "History", email: "meera.jain@college.edu" },
];

export const mockRooms = [
  { id: 1, name: "Room 101", type: "Lecture Hall", capacity: 60 },
  { id: 2, name: "Room 102", type: "Classroom", capacity: 40 },
  { id: 3, name: "Lab A", type: "Computer Lab", capacity: 30 },
  { id: 4, name: "Lab B", type: "Physics Lab", capacity: 25 },
  { id: 5, name: "Room 201", type: "Seminar Hall", capacity: 80 },
  { id: 6, name: "Room 202", type: "Classroom", capacity: 45 },
];

export const mockCourses = [
  { id: 1, name: "Data Structures", code: "CS201", credits: 4, department: "Computer Science" },
  { id: 2, name: "Calculus II", code: "MATH201", credits: 3, department: "Mathematics" },
  { id: 3, name: "Quantum Physics", code: "PHY301", credits: 4, department: "Physics" },
  { id: 4, name: "Organic Chemistry", code: "CHEM201", credits: 3, department: "Chemistry" },
  { id: 5, name: "English Literature", code: "ENG201", credits: 2, department: "English" },
  { id: 6, name: "Modern History", code: "HIST201", credits: 3, department: "History" },
];

export const mockStudents = [
  { id: 1, name: "Arjun Patel", rollNo: "CS2021001", batch: "2021-2025", branch: "Computer Science" },
  { id: 2, name: "Kavya Reddy", rollNo: "CS2021002", batch: "2021-2025", branch: "Computer Science" },
  { id: 3, name: "Rohit Sharma", rollNo: "MATH2021001", batch: "2021-2025", branch: "Mathematics" },
  { id: 4, name: "Ananya Joshi", rollNo: "PHY2021001", batch: "2021-2025", branch: "Physics" },
];

export const timeSlots = [
  "09:00-10:00",
  "10:00-11:00", 
  "11:00-12:00",
  "12:00-13:00",
  "14:00-15:00",
  "15:00-16:00",
  "16:00-17:00"
];

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const mockTimetable = {
  "Monday": {
    "09:00-10:00": { subject: "Data Structures", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201" },
    "10:00-11:00": { subject: "Calculus II", faculty: "Prof. Priya Sharma", room: "Room 102", code: "MATH201" },
    "11:00-12:00": { subject: "Quantum Physics", faculty: "Dr. Anil Gupta", room: "Room 101", code: "PHY301" },
    "12:00-13:00": { subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
    "14:00-15:00": { subject: "Organic Chemistry", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201" },
    "15:00-16:00": { subject: "English Literature", faculty: "Dr. Vikram Singh", room: "Room 202", code: "ENG201" },
    "16:00-17:00": { subject: "Modern History", faculty: "Prof. Meera Jain", room: "Room 201", code: "HIST201" }
  },
  "Tuesday": {
    "09:00-10:00": { subject: "Calculus II", faculty: "Prof. Priya Sharma", room: "Room 102", code: "MATH201" },
    "10:00-11:00": { subject: "Data Structures", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201" },
    "11:00-12:00": { subject: "Organic Chemistry", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201" },
    "12:00-13:00": { subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
    "14:00-15:00": { subject: "Quantum Physics", faculty: "Dr. Anil Gupta", room: "Room 101", code: "PHY301" },
    "15:00-16:00": { subject: "Modern History", faculty: "Prof. Meera Jain", room: "Room 201", code: "HIST201" },
    "16:00-17:00": { subject: "English Literature", faculty: "Dr. Vikram Singh", room: "Room 202", code: "ENG201" }
  },
  "Wednesday": {
    "09:00-10:00": { subject: "Quantum Physics", faculty: "Dr. Anil Gupta", room: "Room 101", code: "PHY301" },
    "10:00-11:00": { subject: "Organic Chemistry", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201" },
    "11:00-12:00": { subject: "Data Structures", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201" },
    "12:00-13:00": { subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
    "14:00-15:00": { subject: "Calculus II", faculty: "Prof. Priya Sharma", room: "Room 102", code: "MATH201" },
    "15:00-16:00": { subject: "English Literature", faculty: "Dr. Vikram Singh", room: "Room 202", code: "ENG201" },
    "16:00-17:00": { subject: "Seminar - AI in Education", faculty: "Guest Speaker", room: "Room 201", code: "SEM001", isSpecial: true, type: "seminar" }
  },
  "Thursday": {
    "09:00-10:00": { subject: "English Literature", faculty: "Dr. Vikram Singh", room: "Room 202", code: "ENG201" },
    "10:00-11:00": { subject: "Modern History", faculty: "Prof. Meera Jain", room: "Room 201", code: "HIST201" },
    "11:00-12:00": { subject: "Calculus II", faculty: "Prof. Priya Sharma", room: "Room 102", code: "MATH201" },
    "12:00-13:00": { subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
    "14:00-15:00": { subject: "Data Structures", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201" },
    "15:00-16:00": { subject: "Quantum Physics", faculty: "Dr. Anil Gupta", room: "Room 101", code: "PHY301" },
    "16:00-17:00": { subject: "Organic Chemistry", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201" }
  },
  "Friday": {
    "09:00-10:00": { subject: "Modern History", faculty: "Prof. Meera Jain", room: "Room 201", code: "HIST201" },
    "10:00-11:00": { subject: "English Literature", faculty: "Dr. Vikram Singh", room: "Room 202", code: "ENG201" },
    "11:00-12:00": { subject: "Holiday - Festival", faculty: "", room: "", code: "", isSpecial: true, type: "holiday" },
    "12:00-13:00": { subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
    "14:00-15:00": { subject: "Holiday - Festival", faculty: "", room: "", code: "", isSpecial: true, type: "holiday" },
    "15:00-16:00": { subject: "Holiday - Festival", faculty: "", room: "", code: "", isSpecial: true, type: "holiday" },
    "16:00-17:00": { subject: "Holiday - Festival", faculty: "", room: "", code: "", isSpecial: true, type: "holiday" }
  },
  "Saturday": {
    "09:00-10:00": { subject: "Data Structures Lab", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201L" },
    "10:00-11:00": { subject: "Data Structures Lab", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201L" },
    "11:00-12:00": { subject: "Chemistry Lab", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201L" },
    "12:00-13:00": { subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
    "14:00-15:00": { subject: "Chemistry Lab", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201L" },
    "15:00-16:00": { subject: "Tutorial Session", faculty: "All Faculty", room: "Room 201", code: "TUT001" },
    "16:00-17:00": { subject: "Tutorial Session", faculty: "All Faculty", room: "Room 201", code: "TUT001" }
  }
};

export const todaySchedule = [
  { time: "09:00-10:00", subject: "Data Structures", faculty: "Dr. Rajesh Kumar", room: "Lab A", code: "CS201" },
  { time: "10:00-11:00", subject: "Calculus II", faculty: "Prof. Priya Sharma", room: "Room 102", code: "MATH201" },
  { time: "11:00-12:00", subject: "Quantum Physics", faculty: "Dr. Anil Gupta", room: "Room 101", code: "PHY301" },
  { time: "12:00-13:00", subject: "Lunch Break", faculty: "", room: "", code: "", isBreak: true },
  { time: "14:00-15:00", subject: "Organic Chemistry", faculty: "Prof. Sunita Verma", room: "Lab B", code: "CHEM201" },
  { time: "15:00-16:00", subject: "English Literature", faculty: "Dr. Vikram Singh", room: "Room 202", code: "ENG201" },
];