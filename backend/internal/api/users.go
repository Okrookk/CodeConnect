package api

import (
	"net/http"

	"strconv"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"gitea.kood.tech/christianasseburg/match-me/internal/models"

	"github.com/gin-gonic/gin"
)

func GetUserHandler(c *gin.Context) {
	// Get user ID from URL parameter
	userIDStr := c.Param("id")
	userID, err := strconv.Atoi(userIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid user ID",
		})
		return
	}

	user, err := database.GetUserByID(userID)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "User not found",
		})
	}

	c.JSON(http.StatusOK, user)

}

func GetUserProfileHandler(c *gin.Context) {
	//Get user ID from the URL parameter
	userIDStr := c.Param("id")
	userID, err := strconv.Atoi(userIDStr)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid user ID",
		})
		return
	}

	// Query profile data using models.Profile
	profile, err := database.GetProfileByUserID(userID)

	if err != nil {
		//profile not found
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Profile not found",
		})
		return
	}
	c.JSON(http.StatusOK, profile)
}

func GetUserBioHandler(c *gin.Context) {
	// Get user ID from URL parameter
	userIDStr := c.Param("id")
	userID, err := strconv.Atoi(userIDStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid user ID",
		})
		return
	}

	var bio models.Bio

	bio, err = database.GetBioByUserID(userID)

	if err != nil {
		// Bio not found
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Bio not found",
		})
		return
	}

	c.JSON(http.StatusOK, bio)
}
