package repository

import (
    "errors"
    "sync"
    "time"

    "github.com/webpadelgo/backend/internal/models"
)

var ErrNotFound = errors.New("not found")

// Repository provides data access methods
type Repository interface {
    CreateBooking(b *models.Booking) error
    GetLapanganByID(id int64) (*models.Lapangan, error)
    GetUserByID(id int64) (*models.User, error)
}

// in-memory implementation
type inMemoryRepo struct {
    mu        sync.Mutex
    bookings  []*models.Booking
    users     map[int64]*models.User
    lapangans map[int64]*models.Lapangan
    nextID    int64
}

// NewInMemoryRepository returns a repository with sample data
func NewInMemoryRepository() Repository {
    r := &inMemoryRepo{
        users:     make(map[int64]*models.User),
        lapangans: make(map[int64]*models.Lapangan),
        nextID:    1,
    }

    // Seed some sample users and lapangans
    r.users[1] = &models.User{ID: 1, Name: "Alice", Email: "alice@example.com"}
    r.users[2] = &models.User{ID: 2, Name: "Bob", Email: "bob@example.com"}

    r.lapangans[1] = &models.Lapangan{ID: 1, Name: "Lapangan A", PricePerHour: 100_000}
    r.lapangans[2] = &models.Lapangan{ID: 2, Name: "Lapangan B", PricePerHour: 150_000}

    return r
}

func (r *inMemoryRepo) CreateBooking(b *models.Booking) error {
    r.mu.Lock()
    defer r.mu.Unlock()
    b.ID = r.nextID
    r.nextID++
    b.CreatedAt = time.Now()
    r.bookings = append(r.bookings, b)
    return nil
}

func (r *inMemoryRepo) GetLapanganByID(id int64) (*models.Lapangan, error) {
    r.mu.Lock()
    defer r.mu.Unlock()
    if l, ok := r.lapangans[id]; ok {
        return l, nil
    }
    return nil, ErrNotFound
}

func (r *inMemoryRepo) GetUserByID(id int64) (*models.User, error) {
    r.mu.Lock()
    defer r.mu.Unlock()
    if u, ok := r.users[id]; ok {
        return u, nil
    }
    return nil, ErrNotFound
}
