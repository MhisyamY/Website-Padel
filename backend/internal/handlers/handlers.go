package handlers

import (
    "encoding/json"
    "net/http"
    "strconv"
    "time"

    "github.com/webpadelgo/backend/internal/repository"
    "github.com/webpadelgo/backend/internal/services"
)

type Handler struct {
    repo repository.Repository
    svc  *services.Service
}

func NewHandler(r repository.Repository, s *services.Service) *Handler {
    return &Handler{repo: r, svc: s}
}

type createBookingRequest struct {
    UserID     int64  `json:"user_id"`
    LapanganID int64  `json:"lapangan_id"`
    Hours      int    `json:"hours"`
    StartISO   string `json:"start_iso"` // optional ISO time
}

func (h *Handler) HandleCreateBooking(w http.ResponseWriter, r *http.Request) {
    if r.Method != http.MethodPost {
        http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
        return
    }

    var req createBookingRequest
    if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
        http.Error(w, "invalid body", http.StatusBadRequest)
        return
    }

    lap, err := h.repo.GetLapanganByID(req.LapanganID)
    if err != nil {
        http.Error(w, "lapangan not found", http.StatusNotFound)
        return
    }

    user, err := h.repo.GetUserByID(req.UserID)
    if err != nil {
        http.Error(w, "user not found", http.StatusNotFound)
        return
    }
    _ = user

    // compute times
    start := time.Now()
    if req.StartISO != "" {
        if t, err := time.Parse(time.RFC3339, req.StartISO); err == nil {
            start = t
        }
    }
    end := start.Add(time.Duration(req.Hours) * time.Hour)

    amount := lap.PricePerHour * float64(req.Hours)

    booking, err := h.svc.CreateBooking(req.UserID, req.LapanganID, start, end, amount)
    if err != nil {
        http.Error(w, "failed to create booking", http.StatusInternalServerError)
        return
    }

    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(map[string]any{
        "booking": booking,
        "total":   strconv.FormatFloat(booking.Amount+booking.BookingFeeAmount+booking.TransferFeeAmount, 'f', 2, 64),
    })
}
