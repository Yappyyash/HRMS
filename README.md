# HRMS Lite - Human Resource Management System

A lightweight, full-stack Human Resource Management System for managing employees and tracking daily attendance.

## 🚀 Live Demo

- **Frontend URL**: [To be deployed]
- **Backend API**: [To be deployed]
- **GitHub Repository**: [Your repository URL]

## 📋 Features

### Employee Management
- ✅ Add new employees with unique Employee ID
- ✅ View all employees in a clean, organized list
- ✅ Delete employee records
- ✅ Validation for required fields and email format
- ✅ Duplicate employee ID prevention

### Attendance Management
- ✅ Mark daily attendance (Present/Absent)
- ✅ View attendance records per employee
- ✅ Filter attendance by date
- ✅ Display total present days per employee

### Bonus Features
- 📊 Dashboard with summary statistics
- 🔍 Advanced filtering options
- 📱 Responsive design for all devices

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **CSS3** - Styling with modern design patterns
- **Axios** - HTTP client

### Backend
- **Python 3.10+** - Programming language
- **FastAPI** - Modern web framework
- **SQLAlchemy** - ORM
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Database
- **PostgreSQL** - Production database
- **SQLite** - Local development (optional)

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Python 3.10+
- PostgreSQL (for production) or SQLite (for local dev)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
Create a `.env` file in the backend directory:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/hrms
# For local development with SQLite:
# DATABASE_URL=sqlite:///./hrms.db
```

5. Run database migrations:
```bash
python -m app.init_db
```

6. Start the server:
```bash
uvicorn app.main:app --reload
```

Backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:8000
```

4. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables:
   - `VITE_API_URL`: Your deployed backend URL
4. Deploy

## 📁 Project Structure

```
HRMS/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI application
│   │   ├── models.py         # Database models
│   │   ├── schemas.py        # Pydantic schemas
│   │   ├── database.py       # Database configuration
│   │   ├── crud.py           # CRUD operations
│   │   └── init_db.py        # Database initialization
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API services
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── .env
└── README.md
```

## 🔌 API Endpoints

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create new employee
- `GET /api/employees/{id}` - Get employee by ID
- `DELETE /api/employees/{id}` - Delete employee

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance/employee/{employee_id}` - Get attendance for specific employee
- `GET /api/attendance/stats/{employee_id}` - Get attendance statistics

## ⚙️ Assumptions & Limitations

1. **Single Admin User**: No authentication/authorization implemented (as per requirements)
2. **Department**: Free text field (no predefined list)
3. **Attendance**: One record per employee per day (duplicate prevention)
4. **Time Zone**: All dates stored in UTC
5. **Data Validation**: Server-side validation for all inputs

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📝 License

This project is created as part of a technical assessment.

## 👤 Author

[Your Name]
