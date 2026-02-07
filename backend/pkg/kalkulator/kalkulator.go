package kalkulator

// Percent returns percentage of amount (e.g., Percent(100, 2) == 2)
func Percent(amount float64, percent float64) float64 {
    return amount * percent / 100.0
}
