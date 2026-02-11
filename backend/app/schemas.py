from pydantic import BaseModel, EmailStr, Field, validator
from datetime import date
from typing import Optional
from enum import Enum

class AttendanceStatus(str, Enum):
    PRESENT = "Present"
    ABSENT = "Absent"

# Employee Schemas
class EmployeeBase(BaseModel):
    employee_id: str = Field(..., min_length=1, description="Unique employee identifier")
    full_name: str = Field(..., min_length=1, description="Employee full name")
    email: EmailStr = Field(..., description="Employee email address")
    department: str = Field(..., min_length=1, description="Department name")

    @validator('employee_id', 'full_name', 'department')
    def not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Field cannot be empty')
        return v.strip()

class EmployeeCreate(EmployeeBase):
    pass

class EmployeeResponse(EmployeeBase):
    id: int

    class Config:
        from_attributes = True

# Attendance Schemas
class AttendanceBase(BaseModel):
    employee_id: int = Field(..., gt=0, description="Employee database ID")
    attendance_date: date = Field(..., alias="date", serialization_alias="date", description="Attendance date")
    status: AttendanceStatus = Field(..., description="Attendance status")

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceResponse(AttendanceBase):
    id: int
    employee: Optional[EmployeeResponse] = None

    class Config:
        from_attributes = True
        populate_by_name = True

# Attendance Statistics Schema
class AttendanceStats(BaseModel):
    employee_id: int
    employee_name: str
    total_days: int
    present_days: int
    absent_days: int
    attendance_percentage: float

# Dashboard Summary Schema
class DashboardSummary(BaseModel):
    total_employees: int
    total_attendance_records: int
    today_present: int
    today_absent: int
