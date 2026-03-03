package api

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"path"
	"strings"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
	"gitea.kood.tech/christianasseburg/match-me/internal/models"
	"gitea.kood.tech/christianasseburg/match-me/internal/services"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

func GetMeHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get user data using database function
	user, err := database.GetUserByID(userID.(int))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "User not found",
		})
		return
	}

	c.JSON(http.StatusOK, user)
}

func GetMeProfileHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get profile using database function
	profile, err := database.GetProfileByUserID(userID.(int))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Profile not found",
		})
		return
	}

	c.JSON(http.StatusOK, profile)
}

func GetMeBioHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	log.Printf("DEBUG: GetMeBioHandler - userID: %v, type: %T", userID, userID)
	fmt.Fprintf(os.Stdout, "DEBUG: GetMeBioHandler - userID: %v, type: %T\n", userID, userID)

	// Query bio data for authenticated user using models.Bio
	var bio models.Bio

	bio, err := database.GetBioByUserID(userID.(int))

	if err != nil {
		log.Printf("ERROR: GetMeBioHandler - SQL error: %v", err)
		fmt.Fprintf(os.Stdout, "ERROR: GetMeBioHandler - SQL error: %v\n", err)
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Bio not found",
		})
		return
	}

	c.JSON(http.StatusOK, bio)
}

func UpdateMyLocationHandler(c *gin.Context) {
	//Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	var req struct {
		Latitude  *float64 `json:"latitude"`
		Longitude *float64 `json:"longitude"`
		Location  string   `json:"location"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request data: " + err.Error(),
		})
		return
	}

	var latitude, longitude float64
	var location string

	//case 1: Coordinates provided
	if req.Latitude != nil && req.Longitude != nil {
		latitude = *req.Latitude
		longitude = *req.Longitude
		location = req.Location

		if location == "" {
			// First try to check if coordinates match any hardcoded city (faster)
			geocodingService := services.NewGeocodingService()
			if isHardcoded, cityName := geocodingService.IsHardcodedCoordinates(latitude, longitude); isHardcoded {
				location = cityName
			} else {
				// If not hardcoded, try reverse geocoding API
				reverseGeocodingService := services.NewReverseGeocodingService()
				if cityName, err := reverseGeocodingService.ReverseGeocode(latitude, longitude); err == nil {
					location = cityName
				} else {
					// If reverse geocoding fails, use coordinates as location
					location = fmt.Sprintf("%.4f, %.4f", latitude, longitude)
				}
			}
		}
	} else if req.Location != "" {
		//try hardcoded cities first(faster)
		geocodingService := services.NewGeocodingService()

		// Check if city has hardcoded coordinates
		if isHardcoded, lat, lon := geocodingService.IsHardcodedCity(strings.ToLower(req.Location)); isHardcoded {
			latitude = lat
			longitude = lon
		} else {
			// if not hardcoded city, use geocoding API
			result, err := geocodingService.GeocodeCityName(req.Location)
			if err != nil {
				c.JSON(http.StatusBadRequest, gin.H{
					"error": fmt.Sprintf("Could not find coordinates for '%s'. Error: %v", req.Location, err),
				})
				return
			}

			// Transform string coordinates into float64
			if lat, err := fmt.Sscanf(result.Lat, "%f", &latitude); err != nil || lat != 1 {
				c.JSON(http.StatusInternalServerError, gin.H{
					"error": "Failed to parse latitude from API response",
				})
				return
			}

			if lon, err := fmt.Sscanf(result.Lon, "%f", &longitude); err != nil || lon != 1 {
				c.JSON(http.StatusInternalServerError, gin.H{
					"error": "Failed to parse longitude from API response",
				})
				return
			}
			req.Location = result.DisplayName
		}
		// Use given location name
		location = req.Location
	} else {
		//case 2: no data
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Either coordinates (latitude, longitude) or location name must be provided",
		})
		return
	}

	//Update user location in db
	err := database.UpdateUserLocation(userID.(int), latitude, longitude, location)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to update location",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Location updated successfully",
		"location": gin.H{
			"latitude":  latitude,
			"longitude": longitude,
			"location":  location,
		},
	})
}

// UploadProfilePicHandler - POST /me/profile/pic
func UploadProfilePicHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get the current profile to retrieve the old profile picture filename
	profile, err := database.GetProfileByUserID(userID.(int))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Profile not found",
		})
		return
	}

	// Delete the old profile picture if it exists
	oldFilePath := "" // No existing picture
	if profile.ProfilePic.Valid {
		oldFilePath = fmt.Sprintf("/app/uploads/%s", profile.ProfilePic.String)
	}

	// Parse the multipart form
	if err := c.Request.ParseMultipartForm(10 << 20); err != nil { // Limit to 10 MB
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid form data",
		})
		return
	}

	// Get the file from the form
	file, err := c.FormFile("profile_pic")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "File is required",
		})
		return
	}

	// Generate UUID filename while preserving extension
	ext := path.Ext(file.Filename) // includes the dot, e.g. ".jpg"
	if ext == "" {
		ext = ".bin" // fallback if no extension provided
	}
	newFilename := uuid.New().String() + ext
	newFilePath := fmt.Sprintf("/app/uploads/%s", newFilename)

	// Save the file to the specified path
	if err := c.SaveUploadedFile(file, newFilePath); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to save file",
		})
		return
	}
	log.Printf("DEBUG: Uploaded file saved to %s", newFilePath)

	// Update the database with the new profile picture filename
	err = database.UpdateProfilePic(userID.(int), newFilename)
	if err != nil {
		// Attempt to remove the newly saved file on DB failure
		_ = os.Remove(newFilePath)
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to update profile picture in database",
		})
		return
	}

	// Delete the old profile picture file if it exists and is different
	if oldFilePath != "" && oldFilePath != newFilePath {
		if err := os.Remove(oldFilePath); err != nil {
			log.Printf("WARNING: Failed to delete old profile picture: %v", err)
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Profile picture uploaded successfully",
		"profile_pic": newFilename,
	})
}

// DeleteProfilePicHandler - DELETE /me/profile/pic
func DeleteProfilePicHandler(c *gin.Context) {
	// Get authenticated user ID from context
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Authentication required",
		})
		return
	}

	// Get the current profile to retrieve the profile picture filename
	profile, err := database.GetProfileByUserID(userID.(int))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Profile not found",
		})
		return
	}

	// Check if user has a profile picture
	if !profile.ProfilePic.Valid || profile.ProfilePic.String == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "No profile picture to delete",
		})
		return
	}

	// Delete the profile picture file
	filePath := fmt.Sprintf("/app/uploads/%s", profile.ProfilePic.String)
	if err := os.Remove(filePath); err != nil {
		log.Printf("WARNING: Failed to delete profile picture file %s: %v", filePath, err)
		// Continue with database update even if file deletion fails
	}

	// Update database to remove profile picture
	err = database.DeleteProfilePic(userID.(int))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Failed to remove profile picture from database",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Profile picture deleted successfully",
	})
}
