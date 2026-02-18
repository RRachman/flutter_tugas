package main

import (
	"fmt"
	"log/slog" // Kita gunakan slog secara konsisten agar tidak bentrok
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/manjurulhoque/book-store/backend/internal/handlers"
	"github.com/manjurulhoque/book-store/backend/internal/middlewares"
	"github.com/manjurulhoque/book-store/backend/internal/models"
	"github.com/manjurulhoque/book-store/backend/internal/repositories"
	"github.com/manjurulhoque/book-store/backend/internal/services"
	"github.com/manjurulhoque/book-store/backend/pkg/db"
)

func init() {
    _ = godotenv.Load(".env")

    // PANGGIL INI DULU! Supaya db.DB terisi
    db.DatabaseConnection() 

    // Baru setelah dipanggil, kita cek
    if db.DB == nil {
        slog.Error("Database connection is nil. Pastikan inisialisasi di pkg/db sudah benar.")
        panic("Database connection is nil")
    }

    slog.Info("Koneksi database terdeteksi di main.go, memulai migrasi...")

    err := db.DB.AutoMigrate(&models.Book{}, &models.User{}, &models.Order{}, &models.OrderBook{})
    if err != nil {
        slog.Error("Error migrating database", "error", err.Error())
        panic(fmt.Sprintf("Error migrating database: %v", err))
    }
    
    slog.Info("Migrasi database berhasil!")
}

func main() {
	// Initialize repositories and services
	orderRepo := repositories.NewOrderRepository(db.DB)
	bookRepo := repositories.NewBookRepository(db.DB)
	userRepo := repositories.NewUserRepository(db.DB)

	orderService := services.NewOrderService(orderRepo)
	bookService := services.NewBookService(bookRepo)
	userService := services.NewUserService(userRepo)

	// Initialize handlers
	orderHandler := handlers.NewOrderHandler(orderService)
	bookHandler := handlers.NewBookHandler(bookService)
	userHandler := handlers.NewUserHandler(userService)

	// Entry point aplikasi
	router := gin.Default()
	router.Static("/uploads", "./uploads")

// Konfigurasi CORS
	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		// TAMBAHKAN "Accept" dan "X-Requested-With" di sini
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "Accept", "X-Requested-With"}, 
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	api := router.Group("/api")
	{
		api.POST("/register", userHandler.Register)
		api.POST("/login", userHandler.Login)
		api.POST("/token/refresh", userHandler.Refresh)

		api.GET("/user-orders", middlewares.AuthMiddleware(), orderHandler.GetOrdersForUser)
		api.POST("/orders", middlewares.AuthMiddleware(), orderHandler.CreateOrder)

		api.GET("/home-books", bookHandler.HomeBooks)
		api.POST("/books", bookHandler.CreateBook)
		api.GET("/books", bookHandler.GetBooks)
		api.GET("/books/:id", bookHandler.GetBookById)
		api.PATCH("/books/:id", bookHandler.UpdateBook)
	}

	slog.Info("Server berjalan di port 8081...")
	err := router.Run(":8081")
	if err != nil {
		slog.Error("Failed to start the server", "error", err.Error())
		panic(err)
	}
}