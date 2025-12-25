import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

function App() {
  const [categories, setCategories] = useState([])
  const [transactions, setTransactions] = useState([])
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [stats, setStats] = useState({ total_income: 0, total_expense: 0, balance: 0 })
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [showTransactionForm, setShowTransactionForm] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)

  // Filter state
  const [filters, setFilters] = useState({
    categoryId: '',
    startDate: '',
    endDate: '',
    type: ''
  })

  // Form state
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    type: 'expense',
    color: '#3B82F6',
    icon: '💰'
  })

  const [transactionForm, setTransactionForm] = useState({
    category_id: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  })

  useEffect(() => {
    fetchCategories()
    fetchTransactions()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [transactions, filters])

  const applyFilters = () => {
    let filtered = [...transactions]

    if (filters.categoryId) {
      filtered = filtered.filter(t => t.category_id === parseInt(filters.categoryId))
    }
    if (filters.type) {
      filtered = filtered.filter(t => t.type === filters.type)
    }
    if (filters.startDate) {
      filtered = filtered.filter(t => new Date(t.date) >= new Date(filters.startDate))
    }
    if (filters.endDate) {
      filtered = filtered.filter(t => new Date(t.date) <= new Date(filters.endDate))
    }

    setFilteredTransactions(filtered)
    calculateStats(filtered)
  }

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/categories`)
      setCategories(response.data)
    } catch (error) {
      console.error('Kategoriler yüklenemedi:', error)
      alert('Kategoriler yüklenirken bir hata oluştu. Lütfen backend servisinin çalıştığından emin olun.')
    }
  }

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API_URL}/transactions`)
      setTransactions(response.data)
      setFilteredTransactions(response.data)
      calculateStats(response.data)
    } catch (error) {
      console.error('İşlemler yüklenemedi:', error)
      alert('İşlemler yüklenirken bir hata oluştu. Lütfen backend servisinin çalıştığından emin olun.')
    }
  }

  const calculateStats = (transactions) => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    setStats({
      total_income: income,
      total_expense: expense,
      balance: income - expense
    })
  }

  const handleCreateCategory = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/categories`, categoryForm)
      setCategoryForm({ name: '', type: 'expense', color: '#3B82F6', icon: '💰' })
      setShowCategoryForm(false)
      fetchCategories()
    } catch (error) {
      console.error('Kategori oluşturulamadı:', error)
      alert('Kategori oluşturulurken hata oluştu: ' + (error.response?.data?.detail || error.message))
    }
  }

  const handleCreateOrUpdateTransaction = async (e) => {
    e.preventDefault()
    try {
      const data = {
        ...transactionForm,
        category_id: parseInt(transactionForm.category_id),
        amount: parseFloat(transactionForm.amount),
        date: new Date(transactionForm.date).toISOString()
      }

      if (editingTransaction) {
        await axios.put(`${API_URL}/transactions/${editingTransaction.id}`, data)
        setEditingTransaction(null)
      } else {
        await axios.post(`${API_URL}/transactions`, data)
      }

      setTransactionForm({
        category_id: '',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense'
      })
      setShowTransactionForm(false)
      fetchTransactions()
    } catch (error) {
      console.error('İşlem kaydedilemedi:', error)
      alert('İşlem kaydedilirken hata oluştu: ' + (error.response?.data?.detail || error.message))
    }
  }

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction)
    setTransactionForm({
      category_id: transaction.category_id.toString(),
      amount: transaction.amount.toString(),
      description: transaction.description || '',
      date: new Date(transaction.date).toISOString().split('T')[0],
      type: transaction.type
    })
    setShowTransactionForm(true)
  }

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Bu işlemi silmek istediğinize emin misiniz?')) {
      try {
        await axios.delete(`${API_URL}/transactions/${id}`)
        fetchTransactions()
      } catch (error) {
        console.error('İşlem silinemedi:', error)
        alert('İşlem silinirken hata oluştu')
      }
    }
  }

  const resetFilters = () => {
    setFilters({
      categoryId: '',
      startDate: '',
      endDate: '',
      type: ''
    })
  }

  const cancelEdit = () => {
    setEditingTransaction(null)
    setShowTransactionForm(false)
    setTransactionForm({
      category_id: '',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      type: 'expense'
    })
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1f2937' }}>💰 Bütçe Planlayıcı</h1>

      {/* İstatistikler */}
      <div className="stats-grid">
        <div className="stat-card income">
          <h3>Toplam Gelir</h3>
          <div className="amount">₺{stats.total_income.toFixed(2)}</div>
        </div>
        <div className="stat-card expense">
          <h3>Toplam Gider</h3>
          <div className="amount">₺{stats.total_expense.toFixed(2)}</div>
        </div>
        <div className="stat-card">
          <h3>Bakiye</h3>
          <div className="amount" style={{ color: stats.balance >= 0 ? '#10b981' : '#ef4444' }}>
            ₺{stats.balance.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Grafik Görselleştirme */}
      {(stats.total_income > 0 || stats.total_expense > 0) && (
        <div className="card">
          <h2>Gelir / Gider Grafiği</h2>
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px', alignItems: 'flex-end', height: '200px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                width: '100%',
                backgroundColor: '#10b981',
                borderRadius: '4px 4px 0 0',
                height: stats.total_income > 0 ? `${Math.min((stats.total_income / Math.max(stats.total_income, stats.total_expense)) * 100, 100)}%` : '5%',
                minHeight: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold'
              }}>
                {stats.total_income > 0 && `₺${stats.total_income.toFixed(0)}`}
              </div>
              <div style={{ marginTop: '10px', fontWeight: '500' }}>Gelir</div>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                width: '100%',
                backgroundColor: '#ef4444',
                borderRadius: '4px 4px 0 0',
                height: stats.total_expense > 0 ? `${Math.min((stats.total_expense / Math.max(stats.total_income, stats.total_expense)) * 100, 100)}%` : '5%',
                minHeight: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold'
              }}>
                {stats.total_expense > 0 && `₺${stats.total_expense.toFixed(0)}`}
              </div>
              <div style={{ marginTop: '10px', fontWeight: '500' }}>Gider</div>
            </div>
          </div>
        </div>
      )}

      {/* Kategoriler */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Kategoriler ({categories.length})</h2>
          <button className="btn btn-primary" onClick={() => setShowCategoryForm(!showCategoryForm)}>
            {showCategoryForm ? 'İptal' : '+ Yeni Kategori'}
          </button>
        </div>

        {showCategoryForm && (
          <form onSubmit={handleCreateCategory} style={{ marginBottom: '20px', padding: '15px', background: '#f9fafb', borderRadius: '4px' }}>
            <div className="form-group">
              <label>Kategori Adı</label>
              <input
                type="text"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Tip</label>
              <select
                value={categoryForm.type}
                onChange={(e) => setCategoryForm({ ...categoryForm, type: e.target.value })}
              >
                <option value="income">Gelir</option>
                <option value="expense">Gider</option>
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div className="form-group">
                <label>Renk</label>
                <input
                  type="color"
                  value={categoryForm.color}
                  onChange={(e) => setCategoryForm({ ...categoryForm, color: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>İkon (Emoji)</label>
                <input
                  type="text"
                  value={categoryForm.icon}
                  onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                  maxLength={2}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Oluştur</button>
          </form>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
          {categories.map(cat => (
            <div
              key={cat.id}
              style={{
                padding: '15px',
                background: cat.color + '20',
                borderLeft: `4px solid ${cat.color}`,
                borderRadius: '4px'
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '5px' }}>{cat.icon}</div>
              <div style={{ fontWeight: '500' }}>{cat.name}</div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                {cat.type === 'income' ? 'Gelir' : 'Gider'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* İşlemler */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>İşlemler ({filteredTransactions.length})</h2>
          <button className="btn btn-primary" onClick={() => {
            setEditingTransaction(null)
            setShowTransactionForm(!showTransactionForm)
            if (showTransactionForm) {
              setTransactionForm({
                category_id: '',
                amount: '',
                description: '',
                date: new Date().toISOString().split('T')[0],
                type: 'expense'
              })
            }
          }}>
            {showTransactionForm ? 'İptal' : '+ Yeni İşlem'}
          </button>
        </div>

        {/* Filtreler */}
        <div style={{ marginBottom: '20px', padding: '15px', background: '#f9fafb', borderRadius: '4px' }}>
          <h3 style={{ marginBottom: '10px', fontSize: '16px' }}>Filtreler</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            <div className="form-group">
              <label>Kategori</label>
              <select
                value={filters.categoryId}
                onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
              >
                <option value="">Tümü</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Tip</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              >
                <option value="">Tümü</option>
                <option value="income">Gelir</option>
                <option value="expense">Gider</option>
              </select>
            </div>
            <div className="form-group">
              <label>Başlangıç Tarihi</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Bitiş Tarihi</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              />
            </div>
          </div>
          {(filters.categoryId || filters.type || filters.startDate || filters.endDate) && (
            <button
              className="btn"
              onClick={resetFilters}
              style={{ marginTop: '10px' }}
            >
              Filtreleri Temizle
            </button>
          )}
        </div>

        {showTransactionForm && (
          <form onSubmit={handleCreateOrUpdateTransaction} style={{ marginBottom: '20px', padding: '15px', background: '#e0f2fe', borderRadius: '4px' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '16px' }}>
              {editingTransaction ? 'İşlemi Düzenle' : 'Yeni İşlem Ekle'}
            </h3>
            <div className="form-group">
              <label>Kategori</label>
              <select
                value={transactionForm.category_id}
                onChange={(e) => setTransactionForm({ ...transactionForm, category_id: e.target.value })}
                required
              >
                <option value="">Seçiniz...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Miktar (₺)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={transactionForm.amount}
                onChange={(e) => setTransactionForm({ ...transactionForm, amount: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Açıklama</label>
              <input
                type="text"
                value={transactionForm.description}
                onChange={(e) => setTransactionForm({ ...transactionForm, description: e.target.value })}
                placeholder="İsteğe bağlı"
              />
            </div>
            <div className="form-group">
              <label>Tarih</label>
              <input
                type="date"
                value={transactionForm.date}
                onChange={(e) => setTransactionForm({ ...transactionForm, date: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Tip</label>
              <select
                value={transactionForm.type}
                onChange={(e) => setTransactionForm({ ...transactionForm, type: e.target.value })}
              >
                <option value="income">Gelir</option>
                <option value="expense">Gider</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">
                {editingTransaction ? 'Güncelle' : 'Oluştur'}
              </button>
              {editingTransaction && (
                <button type="button" className="btn" onClick={cancelEdit}>
                  İptal
                </button>
              )}
            </div>
          </form>
        )}

        <div>
          {filteredTransactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#6b7280', padding: '20px' }}>
              {transactions.length === 0 ? 'Henüz işlem bulunmuyor' : 'Filtreye uygun işlem bulunamadı'}
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Tarih</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Kategori</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Açıklama</th>
                    <th style={{ padding: '10px', textAlign: 'right' }}>Miktar</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map(transaction => (
                    <tr key={transaction.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '10px' }}>
                        {new Date(transaction.date).toLocaleDateString('tr-TR')}
                      </td>
                      <td style={{ padding: '10px' }}>
                        {transaction.category.icon} {transaction.category.name}
                      </td>
                      <td style={{ padding: '10px' }}>{transaction.description || '-'}</td>
                      <td style={{
                        padding: '10px',
                        textAlign: 'right',
                        color: transaction.type === 'income' ? '#10b981' : '#ef4444',
                        fontWeight: '500'
                      }}>
                        {transaction.type === 'income' ? '+' : '-'}₺{transaction.amount.toFixed(2)}
                      </td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
                          <button
                            className="btn btn-primary"
                            style={{ padding: '5px 10px', fontSize: '12px' }}
                            onClick={() => handleEditTransaction(transaction)}
                          >
                            Düzenle
                          </button>
                          <button
                            className="btn btn-danger"
                            style={{ padding: '5px 10px', fontSize: '12px' }}
                            onClick={() => handleDeleteTransaction(transaction.id)}
                          >
                            Sil
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
