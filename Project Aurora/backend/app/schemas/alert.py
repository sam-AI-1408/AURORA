from datetime import datetime
from pydantic import BaseModel


class AlertRead(BaseModel):
    id: int
    title: str
    severity: str
    source: str
    status: str
    created_at: datetime
    description: str | None = None

    class Config:
        orm_mode = True
