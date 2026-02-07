package services

import (
    "time"

    "github.com/webpadelgo/backend/internal/models"
    "github.com/webpadelgo/backend/internal/repository"
    "github.com/webpadelgo/backend/pkg/kalkulator"
)

// Service contains business logic
type Service struct {
    repo repository.Repository
}

// NewService creates a service instance
func NewService(r repository.Repository) *Service {
    return &Service{repo: r}
}

// CalculateBookingFee applies the booking fee (2%)
func (s *Service) CalculateBookingFee(amount float64) float64 {
    return kalkulator.Percent(amount, 2.0)
}

// CalculateTransferFee applies the transfer fee (1%)
func (s *Service) CalculateTransferFee(amount float64) float64 {
    return kalkulator.Percent(amount, 1.0)
}

// CreateBooking builds booking record and persists it
func (s *Service) CreateBooking(userID, lapanganID int64, start, end time.Time, amount float64) (*models.Booking, error) {
    bookingFee := s.CalculateBookingFee(amount)
    transferFee := s.CalculateTransferFee(amount)

    b := &models.Booking{
        UserID:             userID,
        LapanganID:         lapanganID,
        StartTime:          start,
        EndTime:            end,
        Amount:             amount,
        BookingFeePercent:  2.0,
        BookingFeeAmount:   bookingFee,
        TransferFeePercent: 1.0,
        TransferFeeAmount:  transferFee,
    }

    if err := s.repo.CreateBooking(b); err != nil {
        return nil, err
    }
    return b, nil
}
