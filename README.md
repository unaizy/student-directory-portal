# Student Directory Portal

A modern React application showcasing a student directory with reusable components, nested lists, and conditional rendering, built with Vite for optimal performance and fast development experience.

## Project Overview

The Student Directory Portal is a full-stack development project that demonstrates core React concepts including:
- Reusable component architecture
- Props and conditional rendering
- Array methods (map) for dynamic list rendering
- State management and hooks
- Responsive design with CSS Grid

## Components

### StudentCard Component
The StudentCard component is a reusable component that displays individual student information with the following features:
- **Props**: 
  - 
ame - Student's full name
  - ollNumber - Student's roll/ID number
  - course - Course enrolled in
  - email - Student email address
  - skills - Array of skills (rendered using map())
  - isActive - Boolean indicating if student is currently active
- **Features**:
  - Clear display of all student information
  - Skill badges rendered using map() inside the component
  - Conditional status badge (green for Active, gray for Inactive)
  - Hover effects for better UX
  - Responsive design

### App Component
Main application component featuring:
- Header section with title and subtitle
- Directory statistics showing:
  - Total number of students
  - Count of active students vs alumni
  - Most common skill across all students
- Active Students section with StudentCard list
- Alumni section with StudentCard list
- Footer with institution name, contact email, and copyright

## Features

 **Header Section**: Displays "Student Directory 2025" title and "Full Stack Development Batch" subtitle

 **StudentCard Component**: Reusable component with props for student information
- Displays all student details clearly
- Shows skills as styled badges
- Conditional status badge based on isActive prop
- Email as clickable mailto link

 **Student Lists**: 
- Active Students: 5 students with isActive: true
- Alumni: 3 students with isActive: false
- Uses map() method to render StudentCard components
- Unique key prop for each student

 **Directory Statistics**: 
- Total students count
- Active students count
- Alumni count
- Most common skill

 **Styling**:
- Beautiful gradient header
- Card-based design with hover effects
- Status badges with distinct colors (green for active, gray for inactive)
- Responsive grid layout
- Mobile-friendly design

 **Footer Section**: 
- Institution name
- Contact email
- Current year copyright

## Project Structure

`
student-directory-portal/
 src/
    components/
       StudentCard.jsx      # Reusable student card component
       StudentCard.css      # Component styling
    data/
       studentData.js       # Student data arrays (active & alumni)
    App.jsx                  # Main application component
    App.css                  # Application styling
    index.css                # Global styles
    main.jsx                 # React entry point
    assets/                  # Static assets
 public/                      # Public assets
 dist/                        # Build output (generated)
 package.json                 # Project dependencies
 vite.config.js              # Vite configuration
 eslint.config.js            # ESLint configuration
 index.html                   # HTML entry point
 README.md                    # This file
`

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Running Locally

1. **Clone the repository**
   `ash
   git clone https://github.com/unaizy/student-directory.git
   cd student-directory-portal
   `

2. **Install dependencies**
   `ash
   npm install
   `

3. **Start development server**
   `ash
   npm run dev
   `
   The application will be available at http://localhost:5173

4. **Build for production**
   `ash
   npm run build
   `

5. **Preview production build**
   `ash
   npm run preview
   `

## Student Data

The application includes sample student data in src/data/studentData.js:

### Active Students (5 students)
- Unaiz Yameen (FS001)
- Sarah Johnson (FS002)
- Aditya Kumar (FS003)
- Emma Wilson (FS004)
- Rajesh Patel (FS005)

### Alumni (3 students)
- Michael Chen (FS2023001)
- Priya Sharma (FS2023002)
- James Anderson (FS2023003)

Each student has:
- Full name
- Roll number
- Course enrolled
- Email address
- Array of skills (JavaScript, React, Node.js, MongoDB, etc.)
- Active status (true/false)

## Technical Requirements Met

 React with Vite setup
 Reusable StudentCard component
 map() method for rendering lists
 map() inside StudentCard for skills
 Conditional rendering for active/inactive status
 Unique key props for all list items
 Comprehensive CSS styling
 Responsive design
 GitHub repository with proper structure
 Deployment ready

## Links

- **GitHub Repository**: [https://github.com/unaizy/student-directory.git](https://github.com/unaizy/student-directory.git)
- **Live Deployment**: [Ready for deployment on Vercel/Netlify]

## Available Scripts

- 
pm run dev - Start development server with Vite
- 
pm run build - Build for production
- 
pm run lint - Run ESLint
- 
pm run preview - Preview production build

## Styling

The project uses a modern CSS approach with:
- CSS Grid for responsive layouts
- Linear gradients for visual appeal
- CSS variables for consistent theming
- Media queries for mobile responsiveness
- Smooth transitions and hover effects

### Color Scheme
- Primary: #007bff (Blue)
- Success: #28a745 (Green - for Active status)
- Secondary: #6c757d (Gray - for Inactive status)
- Background: #f8f9fa (Light Gray)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Built with Vite for ultra-fast HMR (Hot Module Replacement)
- Optimized bundle size
- Lazy loading ready
- Production build with tree-shaking

## Learning Outcomes

This project demonstrates:
1. Component-based architecture
2. Props drilling and component communication
3. Array methods (map, reduce, forEach)
4. Conditional rendering in React
5. CSS styling and responsive design
6. Git version control
7. Project deployment

## Author

Created as part of Full Stack Development Batch coursework.

## License

Open source project.

## Support

For any issues or questions, please reach out to: studentportal@institution.com

---

**Made with  using React + Vite**
