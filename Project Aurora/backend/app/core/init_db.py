from app.core.database import engine, Base
from app.models import User, Alert


def initialize_database() -> None:
    Base.metadata.create_all(bind=engine)
