package database

import (
	"fmt"
	"time"

	"gitea.kood.tech/christianasseburg/match-me/internal/auth"
	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

// UserDisplay represents user data for display purposes
type UserDisplay struct {
	ID             int    `json:"id"`
	Name           string `json:"name"`
	ProfilePicture string `json:"profile_picture"`
}

type UserSettingsReq struct {
	NewEmail    string `json:"new_email"`
	Password    string `json:"password"`
	NewPassword string `json:"new_password"`
	Message     string `json:"message"`
}

func GetUserByID(userID int) (UserDisplay, error) {
	var user UserDisplay

	err := DB.QueryRow(`
		SELECT
			u.id,
			COALESCE(p.first_name || ' ' || p.last_name, p.username, 'Anonymous') as name,
			COALESCE(p.profile_pic, '') as profile_picture
		FROM users u
		LEFT JOIN profiles p ON u.id = p.user_id
		WHERE u.id = $1
		`, userID).Scan(&user.ID, &user.Name, &user.ProfilePicture)

	if err != nil {
		return user, err
	}

	return user, nil
}

func GetUserByEmail(email string) (models.User, error) {
	var existingUser models.User
	err := DB.QueryRow(
		"SELECT id, email FROM users WHERE email = $1",
		email,
	).Scan(&existingUser.ID, &existingUser.Email)

	if err != nil {
		return existingUser, err
	}
	return existingUser, nil
}

func CreateUser(email, hashedPassword string) (models.User, error) {
	var user models.User
	now := time.Now()

	err := DB.QueryRow(`
		INSERT INTO users (email, password, created_at, updated_at)
		VALUES ($1, $2, $3, $4)
		RETURNING id, email, created_at, updated_at
		`, email, hashedPassword, now, now).Scan(
		&user.ID, &user.Email, &user.CreatedAt, &user.UpdatedAt,
	)

	if err != nil {
		return user, fmt.Errorf("failed to create user: %v", err)
	}

	return user, nil
}

func GetUserForLogin(email string) (models.User, error) {
	var user models.User
	err := DB.QueryRow(
		"SELECT id, email, password, created_at, updated_at FROM users WHERE email = $1",
		email,
	).Scan(&user.ID, &user.Email, &user.Password, &user.CreatedAt, &user.UpdatedAt)

	if err != nil {
		return user, fmt.Errorf("failed to get user: %v", err)
	}

	return user, nil
}

func UpdateSettings(userID int, req UserSettingsReq) (string, error) {
	var user models.User
	err := DB.QueryRow(
		"SELECT email, password FROM users WHERE id = $1",
		userID,
	).Scan(&user.Email, &user.Password)

	if err != nil {
		return "", fmt.Errorf("failed to get user: %v", err)
	}

	// Verify current password
	if !auth.CheckPassword(req.Password, user.Password) {
		return "", fmt.Errorf("invalid password")
	}

	// Update email if provided
	if req.NewEmail != "" {
		// Check if email is already taken
		var existingID int
		err := DB.QueryRow("SELECT id FROM users WHERE email = $1 AND id != $2", req.NewEmail, userID).Scan(&existingID)
		if err == nil {
			return "", fmt.Errorf("email already in use")
		}

		_, err = DB.Exec(`
			UPDATE users 
			SET email = $1, updated_at = CURRENT_TIMESTAMP 
			WHERE id = $2`,
			req.NewEmail, userID)

		if err != nil {
			return "", fmt.Errorf("unable to update email: %v", err)
		}
	}

	// Update password if provided
	if req.NewPassword != "" {
		hashedPassword, err := auth.HashPassword(req.NewPassword)
		if err != nil {
			return "", fmt.Errorf("unable to hash password: %v", err)
		}

		_, err = DB.Exec(`
			UPDATE users 
			SET password = $1, updated_at = CURRENT_TIMESTAMP 
			WHERE id = $2`,
			hashedPassword, userID)

		if err != nil {
			return "", fmt.Errorf("unable to update password: %v", err)
		}
	}

	return "Account settings updated", nil
}
