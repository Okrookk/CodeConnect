package api

import (
	"net/http"
	"strconv"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"github.com/gin-gonic/gin"
)

func GetRecommendationsHandler(c *gin.Context) {
	userID := c.GetInt("user_id")
	limitStr := c.DefaultQuery("limit", "10")

	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit <= 0 || limit > 10 {
		limit = 10
	}

	recommendations, err := database.GetRecommendations(userID, limit)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"recommendations": recommendations,
		"count":           len(recommendations),
		"user_id":         userID,
	})
}
