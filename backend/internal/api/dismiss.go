package api

import (
	"net/http"
	"strconv"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"github.com/gin-gonic/gin"
)

// DismissRecommendationHandler - POST /api/recommendations/:user_id/dismiss
// Dismisses a recommendation so it won't be shown again
func DismissRecommendationHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	dismissedUserIDStr := c.Param("user_id")
	dismissedUserID, err := strconv.Atoi(dismissedUserIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid user ID",
		})
		return
	}

	// Prevent dismissing yourself
	if userID.(int) == dismissedUserID {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Cannot dismiss yourself",
		})
		return
	}

	err = database.DismissRecommendation(userID.(int), dismissedUserID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to dismiss recommendation",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Recommendation dismissed successfully",
	})
}
