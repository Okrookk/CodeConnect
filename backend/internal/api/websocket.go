package api

import (
	"net/http"
	"strings"

	"gitea.kood.tech/christianasseburg/match-me/internal/auth"
	"gitea.kood.tech/christianasseburg/match-me/internal/services"
	"github.com/gin-gonic/gin"
)

var ChatHub *services.Hub

// InitializeWebSocket intializes the websocket hub
func InitializeWebSocket() {
	ChatHub = services.NewHub()
	go ChatHub.Run()
}

func WebSocketHandler(c *gin.Context) {
	// Get token from query parameter
	token := c.Query("token")
	if token == "" {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Token required",
		})
		return
	}

	// Validate token
	claims, err := auth.ValidateToken(token)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Invalid token",
		})
		return
	}

	// Extract username from email (or use email as username)
	username := claims.Email
	if atIndex := strings.Index(claims.Email, "@"); atIndex > 0 {
		username = claims.Email[:atIndex]
	}

	//serve websocket connection
	services.ServeWS(ChatHub, c.Writer, c.Request, claims.UserID, username)
}

// GetOnlineUserHandler returns list of online users
func GetOnlineUsersHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	onlineUsers := ChatHub.GetOnlineUsers()

	c.JSON(http.StatusOK, gin.H{
		"online_users":   onlineUsers,
		"count":          len(onlineUsers),
		"you_are_online": ChatHub.IsUserOnline(userID.(int)),
	})
}
