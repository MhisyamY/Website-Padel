package models

import "time"

// User represents an application user
type User struct {
    ID    int64  `json:"id"`
    Name  string `json:"name"`
    Email string `json:"email"`
}

// Lapangan represents a court/field
type Lapangan struct {
    ID           int64   `json:"id"`
    Name         string  `json:"name"`
    PricePerHour float64 `json:"price_per_hour"`
}

// Booking represents a booking record
type Booking struct {
    ID                    int64     `json:"id"`
    UserID                int64     `json:"user_id"`
    LapanganID            int64     `json:"lapangan_id"`
    StartTime             time.Time `json:"start_time"`
    EndTime               time.Time `json:"end_time"`
    Amount                float64   `json:"amount"`
    BookingFeePercent     float64   `json:"booking_fee_percent"`
    BookingFeeAmount      float64   `json:"booking_fee_amount"`
    TransferFeePercent    float64   `json:"transfer_fee_percent"`
    TransferFeeAmount     float64   `json:"transfer_fee_amount"`
    CreatedAt             time.Time `json:"created_at"`
}
