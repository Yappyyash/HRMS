from sqlalchemy.orm import Session
from sqlalchemy import func
from . import models, schemas
from datetime import date
from typing import List, Optional

# Employee CRUD operations
def get_employee(db: Session, employee_id: int):
    return db.query(models.Employee).filter(models.Employee.id == employee_id).first()

def get_employee_by_employee_id(db: Session, employee_id: str):
    return db.query(models.Employee).filter(models.Employee.employee_id == employee_id).first()

def get_employee_by_email(db: Session, email: str):
    return db.query(models.Employee).filter(models.Employee.email == email).first()

def get_employees(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Employee).offset(skip).limit(limit).all()

def create_employee(db: Session, employee: schemas.EmployeeCreate):
    db_employee = models.Employee(**employee.model_dump())
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee

def delete_employee(db: Session, employee_id: int):
    db_employee = get_employee(db, employee_id)
    if db_employee:
        db.delete(db_employee)
        db.commit()
        return True
    return False

# Attendance CRUD operations
def get_attendance(db: Session, attendance_id: int):
    return db.query(models.Attendance).filter(models.Attendance.id == attendance_id).first()

def get_all_attendance(db: Session, skip: int = 0, limit: int = 1000):
    return db.query(models.Attendance).offset(skip).limit(limit).all()

def get_attendance_by_employee(db: Session, employee_id: int):
    return db.query(models.Attendance).filter(models.Attendance.employee_id == employee_id).all()

def get_attendance_by_date(db: Session, attendance_date: date):
    return db.query(models.Attendance).filter(models.Attendance.date == attendance_date).all()

def get_attendance_by_employee_and_date(db: Session, employee_id: int, attendance_date: date):
    return db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id,
        models.Attendance.date == attendance_date
    ).first()

def create_attendance(db: Session, attendance: schemas.AttendanceCreate):
    db_attendance = models.Attendance(**attendance.model_dump())
    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)
    return db_attendance

def get_attendance_stats(db: Session, employee_id: int):
    employee = get_employee(db, employee_id)
    if not employee:
        return None
    
    total_records = db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id
    ).count()
    
    present_count = db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id,
        models.Attendance.status == models.AttendanceStatus.PRESENT
    ).count()
    
    absent_count = total_records - present_count
    attendance_percentage = (present_count / total_records * 100) if total_records > 0 else 0
    
    return schemas.AttendanceStats(
        employee_id=employee_id,
        employee_name=employee.full_name,
        total_days=total_records,
        present_days=present_count,
        absent_days=absent_count,
        attendance_percentage=round(attendance_percentage, 2)
    )

def get_dashboard_summary(db: Session):
    total_employees = db.query(models.Employee).count()
    total_attendance = db.query(models.Attendance).count()
    
    today = date.today()
    today_attendance = db.query(models.Attendance).filter(models.Attendance.date == today).all()
    
    today_present = sum(1 for a in today_attendance if a.status == models.AttendanceStatus.PRESENT)
    today_absent = sum(1 for a in today_attendance if a.status == models.AttendanceStatus.ABSENT)
    
    return schemas.DashboardSummary(
        total_employees=total_employees,
        total_attendance_records=total_attendance,
        today_present=today_present,
        today_absent=today_absent
    )
