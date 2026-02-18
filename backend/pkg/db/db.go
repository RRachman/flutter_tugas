package db

import (
    "fmt"
    "log"
    "os"

    "gorm.io/driver/postgres"
    "gorm.io/gorm"
)

// 1. INI VARIABEL (Supaya Auth Middleware tidak error)
var DB *gorm.DB

// 2. INI FUNGSI (Supaya main.go tidak error)
// Kita ubah jadi fungsi yang mengembalikan koneksi database
func DatabaseConnection() *gorm.DB {
    // Ambil settingan dari Docker Environment
    dbHost := os.Getenv("DB_HOST")
    dbUser := os.Getenv("DB_USER")
    dbPassword := os.Getenv("DB_PASSWORD")
    dbName := os.Getenv("DB_NAME")
    dbPort := os.Getenv("DB_PORT")
    sslMode := os.Getenv("SSL_MODE")

    // Fallback: Kalau kosong, paksa ke 'db'
    if dbHost == "" {
        dbHost = "db"
    }

    // Rakit alamat koneksinya
    dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=%s", 
        dbHost, dbUser, dbPassword, dbName, dbPort, sslMode)

    fmt.Println("Mencoba connect ke:", dsn)

    var err error
    // Konek ke database
    conn, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

    if err != nil {
        log.Fatal("Gagal connect database: ", err)
    }

    // PENTING: Simpan koneksi ke variabel global 'DB'
    DB = conn

    fmt.Println("Sukses connect ke Database!")
    
    // PENTING: Return koneksi (karena main.go memintanya)
    return conn
}