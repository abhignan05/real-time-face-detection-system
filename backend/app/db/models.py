from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import DateTime

from datetime import datetime

from app.db.database import Base


class ROIData(Base):

    __tablename__ = "roi_data"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    top = Column(Integer)

    right = Column(Integer)

    bottom = Column(Integer)

    left = Column(Integer)

    faces_detected = Column(Integer)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )