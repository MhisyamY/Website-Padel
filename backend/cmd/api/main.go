package main

import (
    "log"
    "net/http"

    "github.com/webpadelgo/backend/env"
    "github.com/webpadelgo/backend/internal/handlers"
    "github.com/webpadelgo/backend/internal/repository"
    "github.com/webpadelgo/backend/internal/services"
)

func main() {
    cfg := env.LoadConfig()
    _ = cfg // currently unused, kept for future DB / payment init

    repo := repository.NewInMemoryRepository()
    svc := services.NewService(repo)
    h := handlers.NewHandler(repo, svc)

    mux := http.NewServeMux()
    mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(200); w.Write([]byte("ok")) })
    mux.HandleFunc("/booking", h.HandleCreateBooking)

    addr := ":8080"
    log.Printf("starting server on %s", addr)
    if err := http.ListenAndServe(addr, mux); err != nil {
        log.Fatalf("server error: %v", err)
    }
}
