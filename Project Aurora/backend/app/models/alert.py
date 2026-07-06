from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime
from app.core.database import Base


class Alert(Base):
    __tablename__ = 'alerts'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    severity = Column(String(50), nullable=False)
    source = Column(String(255), nullable=False)
    status = Column(String(50), default='open')
    created_at = Column(DateTime, default=datetime.utcnow)
    description = Column(String(1024), nullable=True)
