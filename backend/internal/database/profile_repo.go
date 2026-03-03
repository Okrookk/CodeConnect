package database

import (
	"fmt"
	"time"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

// UpdateProfileRequest represents the request data for updating a profile
type UpdateProfileRequest struct {
	FirstName  string `json:"first_name"`
	LastName   string `json:"last_name"`
	Username   string `json:"username"`
	AboutMe    string `json:"about_me"`
	ProfilePic string `json:"profile_pic"`
}

func GetProfileByUserID(userID int) (models.Profile, error) {
	var profile models.Profile

	err := DB.QueryRow(`
		SELECT
			p.user_id as id,
			p.first_name,
			p.last_name,
			p.username,
			p.about_me,
			p.profile_pic
		FROM profiles p
		WHERE p.user_id = $1
	`, userID).Scan(&profile.ID, &profile.FirstName, &profile.LastName, &profile.Username, &profile.AboutMe, &profile.ProfilePic)

	if err != nil {
		//profile not found
		return profile, err
	}
	return profile, nil
}

func UpdateProfile(userID int, req UpdateProfileRequest) (models.Profile, error) {
	var profile models.Profile

	// Check if username is already taken by another user
	if req.Username != "" {
		var existingUserID int
		err := DB.QueryRow(
			"SELECT user_id FROM profiles WHERE username = $1 AND user_id != $2",
			req.Username, userID,
		).Scan(&existingUserID)

		if err == nil {
			return profile, fmt.Errorf("username already taken")
		}
	}

	// Build dynamic UPDATE query
	query := "UPDATE profiles SET updated_at = $1"
	args := []interface{}{time.Now()}
	argIndex := 2

	if req.FirstName != "" {
		query += ", first_name = $" + string(rune(argIndex+'0'))
		args = append(args, req.FirstName)
		argIndex++
	}

	if req.LastName != "" {
		query += ", last_name = $" + string(rune(argIndex+'0'))
		args = append(args, req.LastName)
		argIndex++
	}

	if req.Username != "" {
		query += ", username = $" + string(rune(argIndex+'0'))
		args = append(args, req.Username)
		argIndex++
	}

	if req.AboutMe != "" {
		query += ", about_me = $" + string(rune(argIndex+'0'))
		args = append(args, req.AboutMe)
		argIndex++
	}

	if req.ProfilePic != "" {
		query += ", profile_pic = $" + string(rune(argIndex+'0'))
		args = append(args, req.ProfilePic)
		argIndex++
	}

	query += " WHERE user_id = $" + string(rune(argIndex+'0'))
	args = append(args, userID)

	result, err := DB.Exec(query, args...)
	if err != nil {
		return profile, fmt.Errorf("failed to update profile: %v", err)
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return profile, fmt.Errorf("failed to check update result: %v", err)
	}

	// If no rows affected, create new profile
	if rowsAffected == 0 {
		return CreateProfile(userID, req)
	}

	// Get updated profile data
	err = DB.QueryRow(`
		SELECT id, user_id, first_name, last_name, username, about_me, profile_pic, updated_at
		FROM profiles WHERE user_id = $1
		`, userID).Scan(
		&profile.ID, &profile.UserID, &profile.FirstName, &profile.LastName,
		&profile.Username, &profile.AboutMe, &profile.ProfilePic, &profile.UpdatedAt,
	)

	if err != nil {
		return profile, fmt.Errorf("failed to get updated profile: %v", err)
	}

	return profile, nil
}

func CreateProfile(userID int, req UpdateProfileRequest) (models.Profile, error) {
	var profile models.Profile
	now := time.Now()

	_, err := DB.Exec(`
		INSERT INTO profiles(user_id, first_name, last_name, username, about_me, profile_pic, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		`, userID, req.FirstName, req.LastName, req.Username, req.AboutMe, req.ProfilePic, now)

	if err != nil {
		return profile, fmt.Errorf("failed to create profile: %v", err)
	}

	// Get created profile data
	err = DB.QueryRow(`
		SELECT id, user_id, first_name, last_name, username, about_me, profile_pic, updated_at
		FROM profiles WHERE user_id = $1
		`, userID).Scan(
		&profile.ID, &profile.UserID, &profile.FirstName, &profile.LastName,
		&profile.Username, &profile.AboutMe, &profile.ProfilePic, &profile.UpdatedAt,
	)

	if err != nil {
		return profile, fmt.Errorf("failed to get created profile: %v", err)
	}

	return profile, nil
}

// UpdateProfilePic updates the profile picture for a given user ID
func UpdateProfilePic(userID int, filename string) error {
	// Build the update query
	query := `
		UPDATE profiles 
		SET profile_pic = $1, updated_at = $2 
		WHERE user_id = $3
	`

	// Execute the update query
	_, err := DB.Exec(query, filename, time.Now(), userID)
	if err != nil {
		return fmt.Errorf("failed to update profile picture: %v", err)
	}

	return nil
}

// DeleteProfilePic removes the profile picture for a given user ID
func DeleteProfilePic(userID int) error {
	// Build the update query to set profile_pic to NULL
	query := `
		UPDATE profiles 
		SET profile_pic = NULL, updated_at = $1 
		WHERE user_id = $2
	`

	// Execute the update query
	_, err := DB.Exec(query, time.Now(), userID)
	if err != nil {
		return fmt.Errorf("failed to delete profile picture: %v", err)
	}

	return nil
}
