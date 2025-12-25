from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
from .models import TransactionType


# Category Schemas
class CategoryBase(BaseModel):
    name: str
    type: TransactionType
    color: Optional[str] = "#3B82F6"
    icon: Optional[str] = "💰"


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    color: Optional[str] = None
    icon: Optional[str] = None


class Category(CategoryBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Transaction Schemas
class TransactionBase(BaseModel):
    category_id: int
    amount: float = Field(gt=0, description="Miktar 0'dan büyük olmalı")
    description: Optional[str] = None
    date: datetime
    type: TransactionType


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    category_id: Optional[int] = None
    amount: Optional[float] = Field(None, gt=0)
    description: Optional[str] = None
    date: Optional[datetime] = None


class Transaction(TransactionBase):
    id: int
    created_at: datetime
    category: Category

    class Config:
        from_attributes = True


# Budget Schemas
class BudgetBase(BaseModel):
    category_id: int
    amount: float = Field(gt=0, description="Bütçe miktarı 0'dan büyük olmalı")
    month: int = Field(ge=1, le=12, description="Ay 1-12 arası olmalı")
    year: int = Field(ge=2020, description="Geçerli bir yıl giriniz")


class BudgetCreate(BudgetBase):
    pass


class BudgetUpdate(BaseModel):
    amount: Optional[float] = Field(None, gt=0)


class Budget(BudgetBase):
    id: int
    created_at: datetime
    category: Category

    class Config:
        from_attributes = True


# Dashboard/Statistics Schemas
class CategoryStats(BaseModel):
    category: Category
    total_amount: float
    transaction_count: int


class MonthlyStats(BaseModel):
    month: int
    year: int
    total_income: float
    total_expense: float
    balance: float
    categories: list[CategoryStats]
