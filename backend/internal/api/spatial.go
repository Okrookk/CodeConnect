package api

import (
	"net/http"
	"strconv"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"github.com/gin-gonic/gin"
)

// GetNearbyUsersHandler finds users within user's max radius
func GetNearbyUsersHandler(c *gin.Context) {
	userID := c.GetInt("user_id")

	users, err := database.FindUsersWithinRadius(userID, 0) 
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"users": users})
}

// GetUsersWithinRadiusHandler finds users within specified radius
func GetUsersWithinRadiusHandler(c *gin.Context) {
	userID := c.GetInt("user_id")
	radiusStr := c.Query("radius")

	radius, err := strconv.Atoi(radiusStr)
	if err != nil || radius <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Valid radius parameter required (e.g. ?radius=25)"})
		return
	}

	users, err := database.FindUsersWithinRadius(userID, radius)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"users": users, "radius_km": radius})
}

// GetUserDistanceHandler calculates distance between two users
func GetUserDistanceHandler(c *gin.Context) {
	userID1 := c.GetInt("user_id")
	userID2Str := c.Param("id")

	userID2, err := strconv.Atoi(userID2Str)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid user ID"})
		return
	}

	distance, err := database.CalculateDistance(userID1, userID2)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"distance_km": distance})
}
