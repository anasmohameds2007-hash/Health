# Healthcare Management System

A modern, dynamic, and animated React-based healthcare management website built with MERN stack principles.

## Features

### Public Pages
- **Home**: Landing page with service overview and features
- **Login**: User authentication with animated form
- **Register**: New user registration with validation
- **Book Appointment**: Interactive appointment booking form
- **My Appointments**: View and manage personal appointments
- **Profile**: User profile management with edit functionality

### Admin Pages
- **Dashboard**: Overview with key statistics and recent activity
- **Patients**: Patient management with search and CRUD operations
- **Doctors**: Doctor management with card-based layout
- **Appointments**: Appointment management with status controls
- **Reports**: Analytics and reporting with export options

## Technologies Used

- **React**: Frontend framework
- **Vite**: Build tool and dev server
- **Framer Motion**: Animation library for smooth interactions
- **React Router**: Client-side routing
- **Lucide React**: Icon library
- **CSS**: Separate stylesheets for each component

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx & Navbar.css
│   ├── Sidebar.jsx & Sidebar.css
│   ├── Card.jsx & Card.css
│   └── Loader.jsx & Loader.css
├── pages/
│   ├── admin/
│   │   ├── Dashboard.jsx & Dashboard.css
│   │   ├── Patients.jsx & Patients.css
│   │   ├── Doctors.jsx & Doctors.css
│   │   ├── Appointments.jsx & Appointments.css
│   │   └── Reports.jsx & Reports.css
│   └── public/
│       ├── Home.jsx & Home.css
│       ├── Login.jsx & Login.css
│       ├── Register.jsx & Register.css
│       ├── BookAppointment.jsx & BookAppointment.css
│       ├── MyAppointments.jsx & MyAppointments.css
│       └── Profile.jsx & Profile.css
├── services/
│   └── dummyData.js
├── App.jsx & App.css
└── main.jsx
```

## Key Features

- **Responsive Design**: Mobile-friendly layouts
- **Smooth Animations**: Framer Motion for interactive elements
- **Dynamic UI**: State management and real-time updates
- **Modular Components**: Reusable components with separate CSS
- **Search Functionality**: Filter data across admin pages
- **Form Validation**: Input validation and user feedback

## Future Enhancements

- Backend integration with Node.js and MongoDB
- Real-time notifications
- Advanced analytics with charts
- User role management
- API integration for data persistence