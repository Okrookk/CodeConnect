package api

import (
	"net/http"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"github.com/gin-gonic/gin"
)

type UpdateProfileRequest struct {
	FirstName  string `json:"first_name"`
	LastName   string `json:"last_name"`
	Username   string `json:"username"`
	AboutMe    string `json:"about_me"`
	ProfilePic string `json:"profile_pic"`
}

func UpdateMeProfileHandler(c *gin.Context) {
	//Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	var req UpdateProfileRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request data: " + err.Error(),
		})
		return
	}

	// Convert API request to database request
	dbReq := database.UpdateProfileRequest{
		FirstName:  req.FirstName,
		LastName:   req.LastName,
		Username:   req.Username,
		AboutMe:    req.AboutMe,
		ProfilePic: req.ProfilePic,
	}

	profile, err := database.UpdateProfile(userID.(int), dbReq)
	if err != nil {
		if err.Error() == "username already taken" {
			c.JSON(http.StatusConflict, gin.H{
				"error": "Username already taken",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to update profile",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Profile updated successfully",
		"profile": profile,
	})
}

type UpdateBioRequest struct {
	TechStacks    []string `json:"tech_stacks"`
	PrimProgLang  string   `json:"prim_prog_lang"`
	ExperienceLvl string   `json:"experience_level"`
	Interests     []string `json:"interests"`
	LookingFor    []string `json:"looking_for"`
	Location      string   `json:"location"`
	Latitude      float64  `json:"latitude"`
	Longitude     float64  `json:"longitude"`
	MaxRadius     int      `json:"max_radius"`
}

func UpdateMeBioHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	var req UpdateBioRequest

	err := c.ShouldBindJSON(&req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Invalid request data: " + err.Error(),
		})
		return
	}

	// Convert API request to database request
	dbReq := database.UpdateBioRequest{
		TechStacks:    req.TechStacks,
		PrimProgLang:  req.PrimProgLang,
		ExperienceLvl: req.ExperienceLvl,
		Interests:     req.Interests,
		LookingFor:    req.LookingFor,
		Location:      req.Location,
		Latitude:      req.Latitude,
		Longitude:     req.Longitude,
		MaxRadius:     req.MaxRadius,
	}

	bio, err := database.UpdateBio(userID.(int), dbReq)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to update bio: " + err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Bio updated successfully",
		"bio":     bio,
	})
}

type settingsReq struct {
	NewEmail    string `json:"new_email"`
	Password    string `json:"password"`
	NewPassword string `json:"new_password"`
}

func UpdateMeSettingsHandler(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	var req settingsReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request data",
		})
		return
	}

	dbReq := database.UserSettingsReq{
		NewEmail:    req.NewEmail,
		Password:    req.Password,
		NewPassword: req.NewPassword,
	}

	message, err := database.UpdateSettings(userID.(int), dbReq)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": message,
	})
}
