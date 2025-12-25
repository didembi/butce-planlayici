from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from .. import crud, schemas
from ..database import get_db

router = APIRouter(
    prefix="/budgets",
    tags=["budgets"]
)


@router.get("/", response_model=List[schemas.Budget])
def read_budgets(
    skip: int = 0,
    limit: int = 100,
    month: Optional[int] = None,
    year: Optional[int] = None,
    db: Session = Depends(get_db)
):
    """Tüm bütçeleri listele (ay ve yıl filtreleme ile)"""
    budgets = crud.get_budgets(db, skip=skip, limit=limit, month=month, year=year)
    return budgets


@router.get("/{budget_id}", response_model=schemas.Budget)
def read_budget(budget_id: int, db: Session = Depends(get_db)):
    """Belirli bir bütçeyi getir"""
    db_budget = crud.get_budget(db, budget_id=budget_id)
    if db_budget is None:
        raise HTTPException(status_code=404, detail="Bütçe bulunamadı")
    return db_budget


@router.post("/", response_model=schemas.Budget, status_code=201)
def create_budget(budget: schemas.BudgetCreate, db: Session = Depends(get_db)):
    """Yeni bütçe oluştur"""
    # Kategori kontrolü
    category = crud.get_category(db, budget.category_id)
    if category is None:
        raise HTTPException(status_code=404, detail="Kategori bulunamadı")

    return crud.create_budget(db=db, budget=budget)


@router.put("/{budget_id}", response_model=schemas.Budget)
def update_budget(budget_id: int, budget: schemas.BudgetUpdate, db: Session = Depends(get_db)):
    """Bütçeyi güncelle"""
    db_budget = crud.update_budget(db, budget_id=budget_id, budget=budget)
    if db_budget is None:
        raise HTTPException(status_code=404, detail="Bütçe bulunamadı")
    return db_budget


@router.delete("/{budget_id}", status_code=204)
def delete_budget(budget_id: int, db: Session = Depends(get_db)):
    """Bütçeyi sil"""
    success = crud.delete_budget(db, budget_id=budget_id)
    if not success:
        raise HTTPException(status_code=404, detail="Bütçe bulunamadı")
    return None


@router.get("/stats/monthly")
def get_monthly_statistics(month: int, year: int, db: Session = Depends(get_db)):
    """Aylık istatistikleri getir"""
    if month < 1 or month > 12:
        raise HTTPException(status_code=400, detail="Geçersiz ay değeri (1-12 arası olmalı)")
    if year < 2020:
        raise HTTPException(status_code=400, detail="Geçersiz yıl değeri")

    stats = crud.get_monthly_stats(db, month=month, year=year)
    return stats
