package main

import (
	"log"
	"os"

	apihandlers "gitea.kood.tech/christianasseburg/match-me/internal/api"
	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"gitea.kood.tech/christianasseburg/match-me/internal/middleware"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// Set log output to stdout for Docker compatibility
	log.SetOutput(os.Stdout)

	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	// Connect to database
	if err := database.Connect(); err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer database.Close()

	// Initialize WebSocket hub
	apihandlers.InitializeWebSocket()

	// Set Gin mode
	if os.Getenv("GIN_MODE") == "release" {
		gin.SetMode(gin.ReleaseMode)
	}

	// Create router
	r := gin.Default()

	// CORS middleware
	r.Use(func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Origin, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	// Health check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	// Static file serving removed - files are served by Nginx

	// API routes
	api := r.Group("/api")
	{
		// Auth routes (no authentication required)
		auth := api.Group("/auth")
		{
			auth.POST("/register", apihandlers.RegisterHandler)
			auth.POST("/login", apihandlers.LoginHandler)
		}

		// Protected routes
		protected := api.Group("/")
		protected.Use(middleware.AuthMiddleware())
		{

			// 		// Logout (authentication required)
			protected.POST("/logout", apihandlers.LogoutHandler)

			// 		// Me routes
			protected.GET("/me", apihandlers.GetMeHandler)
			protected.GET("/me/profile", apihandlers.GetMeProfileHandler)
			protected.GET("/me/bio", apihandlers.GetMeBioHandler)
			protected.PUT("/me/profile", apihandlers.UpdateMeProfileHandler)
			protected.PUT("/me/bio", apihandlers.UpdateMeBioHandler)
			protected.PUT("/me/location", apihandlers.UpdateMyLocationHandler)
			protected.POST("/me/profile/pic", apihandlers.UploadProfilePicHandler)
			protected.DELETE("/me/profile/pic", apihandlers.DeleteProfilePicHandler)
			protected.GET("/me/recommendation-weights", apihandlers.GetRecommendationWeightsHandler)
			protected.PUT("/me/recommendation-weights", apihandlers.UpdateRecommendationWeightsHandler)
			protected.PUT("/me/profile/settings", apihandlers.UpdateMeSettingsHandler)

			// 		// User routes
			protected.GET("/users/:id", apihandlers.GetUserHandler)
			protected.GET("/users/:id/profile", apihandlers.GetUserProfileHandler)
			protected.GET("/users/:id/bio", apihandlers.GetUserBioHandler)
			protected.GET("/users/nearby", apihandlers.GetNearbyUsersHandler)
			protected.GET("/users/nearby/radius", apihandlers.GetUsersWithinRadiusHandler)
			protected.GET("/users/:id/distance", apihandlers.GetUserDistanceHandler)

			// 		// Recommendations
			protected.GET("/recommendations", apihandlers.GetRecommendationsHandler)
			protected.POST("/recommendations/:user_id/dismiss", apihandlers.DismissRecommendationHandler)

			// 		// Connections
			protected.GET("/connections", apihandlers.GetConnectionsHandler)
			protected.GET("/connections/pending", apihandlers.GetPendingRequestsHandler)
			protected.GET("/connections/outgoing", apihandlers.GetOutgoingRequestsHandler)
			protected.POST("/connections/:id", apihandlers.CreateConnectionHandler)
			protected.PUT("/connections/:id", apihandlers.UpdateConnectionHandler)
			protected.DELETE("/connections/:id", apihandlers.DeleteConnectionHandler)

			// Chat
			protected.GET("/chats", apihandlers.GetChatsHandler)
			protected.GET("/chats/:target_id", apihandlers.GetChatMessagesHandler)
			protected.POST("/chats/:target_id", apihandlers.SendMessageHandler)

			// 		// online users
			protected.GET("/online-users", apihandlers.GetOnlineUsersHandler)

		}
	}

	// WebSocket (no auth middleware, handles auth internally)
	api.GET("/ws", apihandlers.WebSocketHandler)

	// Get port from environment
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
