package api

import (
	"net/http"

	"strconv"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"gitea.kood.tech/christianasseburg/match-me/internal/services"
	"github.com/gin-gonic/gin"
)

// GetChatsHandler - GET /api/chats
// Returns list of all chat conversations for the user
func GetChatsHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	chats, err := database.GetChats(userID.(int))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Unable to find chats",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"chats": chats,
		"count": len(chats),
	})
}

// GetChatMessagesHandler - GET /api/chats/:target_id
// Returns messages between current user and target user
// Supports pagination with ?limit=50&offset=0 parameters
func GetChatMessagesHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}
	targetIDStr := c.Param("target_id")
	targetID, err := strconv.Atoi(targetIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid target_id",
		})
		return
	}

	// Parse pagination parameters
	limitStr := c.DefaultQuery("limit", "50")
	offsetStr := c.DefaultQuery("offset", "0")

	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit <= 0 || limit > 100 {
		limit = 50 // Default to 50, max 100
	}

	offset, err := strconv.Atoi(offsetStr)
	if err != nil || offset < 0 {
		offset = 0 // Default to 0
	}

	hasConnection, err := database.CheckConnection(userID.(int), targetID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to check connection",
		})
		return
	}

	if !hasConnection {
		c.JSON(http.StatusForbidden, gin.H{
			"error": "No connection with this user",
		})
		return
	}

	messages, totalCount, err := database.GetChatMessagesPaginated(userID.(int), targetID, limit, offset)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Unable to find messages",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"messages":    messages,
		"count":       len(messages),
		"total_count": totalCount,
		"limit":       limit,
		"offset":      offset,
		"has_more":    offset+limit < totalCount,
	})
}

// SendMessageHandler - POST /api/chats/:target_id
// Sends a message to target user
func SendMessageHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	targetIDStr := c.Param("target_id")
	targetID, err := strconv.Atoi(targetIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid target_id",
		})
		return
	}

	//parse message from request body
	var request struct {
		Message string `json:"message" binding:"required"`
	}
	if err := c.ShouldBindJSON(&request); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request data",
		})
		return
	}

	//Check if users have a accepted connection
	hasConnection, err := database.CheckConnection(userID.(int), targetID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to check connection",
		})
		return
	}
	if !hasConnection {
		c.JSON(http.StatusForbidden, gin.H{
			"error": "No connection with this user",
		})
		return
	}

	//send message
	message, err := database.SendMessage(userID.(int), targetID, request.Message)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to send message",
		})
		return
	}

	//Send websocket message if hub is abailable
	if ChatHub != nil {
		wsMessage := services.Message{
			Type:      "chat",
			UserID:    userID.(int),
			TargetID:  targetID,
			Content:   request.Message,
			Timestamp: message.CreatedAt.Format("2006-01-02T15:04:05Z"),
		}
		ChatHub.BroadcastMessage(wsMessage)
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Message sent successfully",
		"data":    message,
	})

}
