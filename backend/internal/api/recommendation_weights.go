package api

import (
	"database/sql"
	"net/http"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"gitea.kood.tech/christianasseburg/match-me/internal/models"
	"github.com/gin-gonic/gin"
)

// GetRecommendationWeightsHandler - GET /api/me/recommendation-weights
// Returns user's recommendation weights
func GetRecommendationWeightsHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	weights, err := database.GetRecommendationWeights(userID.(int))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to get recommendation weights",
		})
		return
	}

	c.JSON(http.StatusOK, weights)
}

// UpdateRecommendationWeightsHandler - PUT /api/me/recommendation-weights
// Updates user's recommendation weights
func UpdateRecommendationWeightsHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	var req models.UpdateRecommendationWeightsRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request data",
		})
		return
	}

	dbReq := models.RecommendationWeights{
		LocationWeight:      req.LocationWeight,
		TechWeight:          req.TechWeight,
		InterestWeight:      req.InterestWeight,
		LookingForWeight:    req.LookingForWeight,
		FilterByPrimaryLang: req.FilterByPrimaryLang,
		WantedPrimaryLang:   sql.NullString{String: "", Valid: false}, // Always empty - not used anymore
	}

	weights, err := database.UpdateRecommendationWeights(userID.(int), dbReq)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, weights)
}
