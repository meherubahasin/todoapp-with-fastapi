from pydantic import BaseModel, constr
from typing import Optional
from typing import Annotated
# ----- User -----
class UserBase(BaseModel):
    username: str

PasswordType = Annotated[str, constr(min_length=6, max_length=120)]

class UserCreate(BaseModel):
    username: str
    password: PasswordType
class UserOut(UserBase):
    id: int
    class Config:
        from_attributes = True


# ----- Todo -----
class TodoBase(BaseModel):
    title: str
    description: Optional[str] = None

class TodoCreate(TodoBase):
    pass

class TodoUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

class TodoOut(TodoBase):
    id: int
    completed: bool
    class Config:
        from_attributes = True
