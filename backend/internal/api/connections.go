package api

import (
	"net/http"
	"strconv"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"github.com/gin-gonic/gin"
)

func GetConnectionsHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get connections using database function
	connections, err := database.GetConnectionsByUserID(userID.(int))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to retrieve connections",
		})
		return
	}

	// Convert to simple format for frontend
	var simpleConnections []map[string]int
	for _, conn := range connections {
		// Return the other user's ID (not the authenticated user's ID)
		var otherUserID int
		if conn.UserID == userID.(int) {
			otherUserID = conn.TargetID
		} else {
			otherUserID = conn.UserID
		}
		simpleConnections = append(simpleConnections, map[string]int{
			"id":            otherUserID, // user_id for display
			"connection_id": conn.ID,     // connection_id for API calls
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"connections": simpleConnections,
	})
}

func GetOutgoingRequestsHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get outgoing requests using database function
	connections, err := database.GetOutgoingRequests(userID.(int))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to retrieve outgoing requests",
		})
		return
	}

	// Convert to simple format for frontend
	var simpleConnections []map[string]int
	for _, conn := range connections {
		simpleConnections = append(simpleConnections, map[string]int{
			"id":        conn.ID,       // connection_id
			"target_id": conn.TargetID, // target user_id
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"connections": simpleConnections,
	})
}

func GetPendingRequestsHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get pending requests using database function
	connections, err := database.GetPendingRequests(userID.(int))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to retrieve pending requests",
		})
		return
	}

	// Convert to simple format for frontend
	var simpleConnections []map[string]int
	for _, conn := range connections {
		// Return both connection_id and user_id for frontend
		simpleConnections = append(simpleConnections, map[string]int{
			"id":      conn.ID,     // connection_id for API calls
			"user_id": conn.UserID, // user_id for display
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"connections": simpleConnections,
	})

}

func CreateConnectionHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	//Get target user ID from URL parameter
	targetIDStr := c.Param("id")
	targetID, err := strconv.Atoi(targetIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid target user ID",
		})
		return
	}

	//check if user trying to connect with themself
	if userID == targetID {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Cannot send connection request to yourself",
		})
		return
	}

	//check if target user exists
	var targetExists bool
	err = database.DB.QueryRow("SELECT EXISTS(SELECT 1 from users WHERE id = $1)", targetID).Scan(&targetExists)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to check if target user exists",
		})
		return
	}

	if !targetExists {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Target user not found",
		})
		return
	}

	// Create connection using database function
	connection, err := database.CreateConnection(userID.(int), targetID)
	if err != nil {
		if err.Error() == "connection already exists" {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "Connection already exists",
			})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to create connection request",
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message":    "Connection request sent successfully",
		"connection": connection,
	})
}

func UpdateConnectionHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	connectionIDStr := c.Param("id")
	connectionID, err := strconv.Atoi(connectionIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid connection ID",
		})
		return
	}

	var req struct {
		Status string `json:"status" binding:"required"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request body",
		})
		return
	}

	if req.Status != "accepted" && req.Status != "rejected" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Status must be 'accepted' or 'rejected'",
		})
		return
	}

	// Get current connection details
	var currentUserID, currentTargetID int
	var currentStatus string
	var currentCreatedAt string
	err = database.DB.QueryRow(`
		SELECT user_id, target_id, status, created_at
		FROM connections
		WHERE id = $1
	`, connectionID).Scan(&currentUserID, &currentTargetID, &currentStatus, &currentCreatedAt)

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Connection not found",
		})
		return
	}

	// Check if user is the receiver of the connection request
	// Only the target can accept/reject a request
	if currentTargetID != userID {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Cannot update your own sent request",
		})
		return
	}

	// Check if connection is in pending status
	if currentStatus != "pending" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Connection is not in pending status",
		})
		return
	}

	// Update connection status using database function
	connection, err := database.UpdateConnectionStatus(connectionID, req.Status)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to update connection",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":    "Connection updated successfully",
		"connection": connection,
	})
}

func DeleteConnectionHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	connectionIDStr := c.Param("id")
	connectionID, err := strconv.Atoi(connectionIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid connection ID",
		})
		return
	}

	message, err := database.DeleteConnection(userID.(int), connectionID)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": message,
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": message,
	})
}
