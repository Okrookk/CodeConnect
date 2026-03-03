package middleware

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	"gitea.kood.tech/christianasseburg/match-me/internal/auth"

	"github.com/gin-gonic/gin"
)

func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")

		if authHeader == "" {
			log.Printf("DEBUG: AuthMiddleware - No Authorization header")
			fmt.Fprintf(os.Stdout, "DEBUG: AuthMiddleware - No Authorization header\n")
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header required"})
			c.Abort()
			return
		}

		// Check if header starts with "Bearer "
		if !strings.HasPrefix(authHeader, "Bearer ") {
			log.Printf("DEBUG: AuthMiddleware - Invalid header format: %s", authHeader)
			fmt.Fprintf(os.Stdout, "DEBUG: AuthMiddleware - Invalid header format: %s\n", authHeader)
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid authorization header format"})
			c.Abort()
			return
		}

		// Extract token
		tokenString := strings.TrimPrefix(authHeader, "Bearer ")
		log.Printf("DEBUG: AuthMiddleware - Token string: %s", tokenString)
		fmt.Fprintf(os.Stdout, "DEBUG: AuthMiddleware - Token string: %s\n", tokenString)

		// Validate token
		claims, err := auth.ValidateToken(tokenString)
		if err != nil {
			log.Printf("DEBUG: AuthMiddleware - Token validation failed: %v", err)
			fmt.Fprintf(os.Stdout, "DEBUG: AuthMiddleware - Token validation failed: %v\n", err)
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid token"})
			c.Abort()
			return
		}

		log.Printf("DEBUG: AuthMiddleware - Token validated successfully, userID: %d, email: %s", claims.UserID, claims.Email)
		fmt.Fprintf(os.Stdout, "DEBUG: AuthMiddleware - Token validated successfully, userID: %d, email: %s\n", claims.UserID, claims.Email)

		// Set user info in context
		c.Set("user_id", claims.UserID)
		c.Set("email", claims.Email)

		c.Next()
	}
}
