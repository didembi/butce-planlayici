from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from .. import crud, schemas, models
from ..database import get_db

router = APIRouter(
    prefix="/transactions",
    tags=["transactions"]
)


@router.get("/", response_model=List[schemas.Transaction])
def read_transactions(
    skip: int = 0,
    limit: int = 100,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    category_id: Optional[int] = None,
    transaction_type: Optional[models.TransactionType] = None,
    db: Session = Depends(get_db)
):
    """Tüm işlemleri listele (filtreleme desteği ile)"""
    transactions = crud.get_transactions(
        db,
        skip=skip,
        limit=limit,
        start_date=start_date,
        end_date=end_date,
        category_id=category_id,
        transaction_type=transaction_type
    )
    return transactions


@router.get("/{transaction_id}", response_model=schemas.Transaction)
def read_transaction(transaction_id: int, db: Session = Depends(get_db)):
    """Belirli bir işlemi getir"""
    db_transaction = crud.get_transaction(db, transaction_id=transaction_id)
    if db_transaction is None:
        raise HTTPException(status_code=404, detail="İşlem bulunamadı")
    return db_transaction


@router.post("/", response_model=schemas.Transaction, status_code=201)
def create_transaction(transaction: schemas.TransactionCreate, db: Session = Depends(get_db)):
    """Yeni işlem oluştur"""
    # Kategori kontrolü
    category = crud.get_category(db, transaction.category_id)
    if category is None:
        raise HTTPException(status_code=404, detail="Kategori bulunamadı")

    return crud.create_transaction(db=db, transaction=transaction)


@router.put("/{transaction_id}", response_model=schemas.Transaction)
def update_transaction(
    transaction_id: int,
    transaction: schemas.TransactionUpdate,
    db: Session = Depends(get_db)
):
    """İşlemi güncelle"""
    # Eğer category_id güncelleniyor ise kontrol et
    if transaction.category_id:
        category = crud.get_category(db, transaction.category_id)
        if category is None:
            raise HTTPException(status_code=404, detail="Kategori bulunamadı")

    db_transaction = crud.update_transaction(db, transaction_id=transaction_id, transaction=transaction)
    if db_transaction is None:
        raise HTTPException(status_code=404, detail="İşlem bulunamadı")
    return db_transaction


@router.delete("/{transaction_id}", status_code=204)
def delete_transaction(transaction_id: int, db: Session = Depends(get_db)):
    """İşlemi sil"""
    success = crud.delete_transaction(db, transaction_id=transaction_id)
    if not success:
        raise HTTPException(status_code=404, detail="İşlem bulunamadı")
    return None
