package env

import "os"

type Config struct {
    DBPassword    string
    PaymentAPIKey string
}

// LoadConfig reads configuration from environment variables
func LoadConfig() *Config {
    return &Config{
        DBPassword:    os.Getenv("DB_PASSWORD"),
        PaymentAPIKey: os.Getenv("PAYMENT_API_KEY"),
    }
}
