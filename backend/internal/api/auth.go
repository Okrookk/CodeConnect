package api

import (
	"net/http"
	

	"gitea.kood.tech/christianasseburg/match-me/internal/auth"
	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"gitea.kood.tech/christianasseburg/match-me/internal/models"
	"github.com/gin-gonic/gin"
)

type RegisterRequest struct {
	Email     string `json:"email" binding:"required,email"`
	Password  string `json:"password" binding:"required,min=6"`
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Username  string `json:"username" binding:"required"`
}

type RegisterResponse struct {
	Token string      `json:"token"`
	User  models.User `json:"user"`
}

func RegisterHandler(c *gin.Context) {
	var req RegisterRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request data: " + err.Error()})
		return
	}

	_, err := database.GetUserByEmail(req.Email)

	if err == nil {
		c.JSON(http.StatusConflict, gin.H{
			"error": "Email already exists",
		})
		return
	}

	hashedPassword, err := auth.HashPassword(req.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to process password",
		})
		return
	}

	user, err := database.CreateUser(req.Email, hashedPassword)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to create user",
		})
		return
	}

	token, err := auth.GenerateToken(user.ID, user.Email)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to generate token",
		})
		return
	}

	// Create profile record
	profileReq := database.UpdateProfileRequest{
		FirstName: req.FirstName,
		LastName:  req.LastName,
		Username:  req.Username,
	}

	_, err = database.CreateProfile(user.ID, profileReq)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to create profile: " + err.Error(),
		})
		return
	}

	// Create bio record
	bioReq := database.CreateBioRequest{
		MaxRadius: 50, // Default radius
	}

	_, err = database.CreateBio(user.ID, bioReq)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to create bio: " + err.Error(),
		})
		return
	}

	response := RegisterResponse{
		Token: token,
		User:  user,
	}

	c.JSON(http.StatusCreated, response)
}

type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

type LoginResponse struct {
	Token string      `json:"token"`
	User  models.User `json:"user"`
}

func LoginHandler(c *gin.Context) {
	var req LoginRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request data: " + err.Error(),
		})
		return
	}

	user, err := database.GetUserForLogin(req.Email)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Invalid email or password",
		})
		return
	}

	if !auth.CheckPassword(req.Password, user.Password) {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Invalid email or password",
		})
		return
	}

	token, err := auth.GenerateToken(user.ID, user.Email)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to generate token",
		})
		return
	}

	// Do not return password
	user.Password = ""

	response := LoginResponse{
		Token: token,
		User:  user,
	}

	c.JSON(http.StatusOK, response)
}

func LogoutHandler(c *gin.Context) {
	// JWT tokens are stateless, so logout is mainly a frontend operation
	// Could add token blacklist logic here if needed

	// Get user info from context (set by AuthMiddleware)
	userID := c.GetInt("user_id")
	email := c.GetString("email")

	c.JSON(http.StatusOK, gin.H{
		"message": "Successfully logged out",
		"user_id": userID,
		"email":   email,
	})
}
