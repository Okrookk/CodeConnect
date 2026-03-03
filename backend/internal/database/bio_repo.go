package database

import (
	"fmt"
	"time"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
	"github.com/lib/pq"
)

// CreateBioRequest represents the request data for creating a bio
type CreateBioRequest struct {
	MaxRadius int `json:"max_radius"`
}

// UpdateBioRequest represents the request data for updating a bio
type UpdateBioRequest struct {
	TechStacks    pq.StringArray `json:"tech_stacks"`
	PrimProgLang  string         `json:"prim_prog_lang"`
	ExperienceLvl string         `json:"experience_level"`
	Interests     pq.StringArray `json:"interests"`
	LookingFor    pq.StringArray `json:"looking_for"`
	Location      string         `json:"location"`
	Latitude      float64        `json:"latitude"`
	Longitude     float64        `json:"longitude"`
	MaxRadius     int            `json:"max_radius"`
}

func CreateBio(userID int, req CreateBioRequest) (models.Bio, error) {
	var bio models.Bio
	now := time.Now()

	_, err := DB.Exec(`
		INSERT INTO bios (user_id, max_radius, updated_at)
		VALUES ($1, $2, $3)
		`, userID, req.MaxRadius, now)

	if err != nil {
		return bio, fmt.Errorf("failed to create bio: %v", err)
	}

	// Get created bio data
	err = DB.QueryRow(`
		SELECT id, user_id, techstacks, primproglang, experiencelvl, interests, 
		       looking_for, location, latitude, longitude, max_radius, updated_at
		FROM bios WHERE user_id = $1
		`, userID).Scan(
		&bio.ID, &bio.UserID, &bio.TechStacks, &bio.PrimProgLang, &bio.ExperienceLvl,
		&bio.Interests, &bio.LookingFor, &bio.Location, &bio.Latitude, &bio.Longitude,
		&bio.MaxRadius, &bio.UpdatedAt,
	)

	if err != nil {
		return bio, fmt.Errorf("failed to get created bio: %v", err)
	}

	return bio, nil
}

func GetBioByUserID(userID int) (models.Bio, error) {
	var bio models.Bio

	query := `
		SELECT
			b.id,
			b.user_id,
			b.techstacks,
			b.primproglang,
			b.experiencelvl,
			b.interests,
			b.looking_for,
			b.location,
			b.latitude,
			b.longitude,
			b.max_radius,
			b.updated_at
		FROM bios b
		WHERE b.user_id = $1
	`

	err := DB.QueryRow(query, userID).Scan(
		&bio.ID,
		&bio.UserID,
		&bio.TechStacks,
		&bio.PrimProgLang,
		&bio.ExperienceLvl,
		&bio.Interests,
		&bio.LookingFor,
		&bio.Location,
		&bio.Latitude,
		&bio.Longitude,
		&bio.MaxRadius,
		&bio.UpdatedAt,
	)

	if err != nil {
		return bio, fmt.Errorf("failed to get bio: %v", err)
	}

	return bio, nil
}

func UpdateBio(userID int, req UpdateBioRequest) (models.Bio, error) {
	query := "UPDATE bios SET updated_at = $1"
	args := []interface{}{time.Now()}
	argIndex := 2
	var bio models.Bio

	if len(req.TechStacks) > 0 {
		query += ", techstacks = $" + string(rune(argIndex+'0'))
		args = append(args, pq.StringArray(req.TechStacks))
		argIndex++
	}

	if req.PrimProgLang != "" {
		query += ", primproglang = $" + string(rune(argIndex+'0'))
		args = append(args, req.PrimProgLang)
		argIndex++
	}

	if req.ExperienceLvl != "" {
		query += ", experiencelvl = $" + string(rune(argIndex+'0'))
		args = append(args, req.ExperienceLvl)
		argIndex++
	}

	if len(req.Interests) > 0 {
		query += ", interests = $" + string(rune(argIndex+'0'))
		args = append(args, pq.StringArray(req.Interests))
		argIndex++
	}

	if len(req.LookingFor) > 0 {
		query += ", looking_for = $" + string(rune(argIndex+'0'))
		args = append(args, pq.StringArray(req.LookingFor))
		argIndex++
	}

	if req.MaxRadius > 0 {
		query += ", max_radius = $" + string(rune(argIndex+'0'))
		args = append(args, req.MaxRadius)
		argIndex++
	}

	query += " WHERE user_id = $" + string(rune(argIndex+'0'))
	args = append(args, userID)

	result, err := DB.Exec(query, args...)
	if err != nil {
		return bio, fmt.Errorf("failed to update bio: %v", err)
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return bio, fmt.Errorf("failed to check update result: %v", err)
	}

	if rowsAffected == 0 {
		// Bio doesn't exist, create it
		createReq := CreateBioRequest{
			MaxRadius: req.MaxRadius,
		}
		return CreateBio(userID, createReq)
	}

	err = DB.QueryRow(`
		SELECT
			b.id,
			b.user_id,
			b.techstacks,
			b.primproglang,
			b.experiencelvl,
			b.interests,
			b.looking_for,
			b.location,
			b.latitude,
			b.longitude,
			b.max_radius,
			b.updated_at
		FROM bios b
		WHERE b.user_id = $1
	`, userID).Scan(
		&bio.ID, &bio.UserID, &bio.TechStacks, &bio.PrimProgLang, &bio.ExperienceLvl,
		&bio.Interests, &bio.LookingFor, &bio.Location, &bio.Latitude, &bio.Longitude,
		&bio.MaxRadius, &bio.UpdatedAt,
	)

	if err != nil {
		return bio, fmt.Errorf("failed to get updated bio: %v", err)
	}

	return bio, nil
}

// IsBioComplete checks if all required bio fields are filled
func IsBioComplete(userID int) (bool, error) {
	bio, err := GetBioByUserID(userID)
	if err != nil {
		return false, fmt.Errorf("failed to fetch user bio: %v", err)
	}

	// Check all required fields
	if len(bio.TechStacks) == 0 {
		return false, nil
	}

	if !bio.PrimProgLang.Valid || bio.PrimProgLang.String == "" {
		return false, nil
	}

	if !bio.ExperienceLvl.Valid || bio.ExperienceLvl.String == "" {
		return false, nil
	}

	if len(bio.Interests) == 0 {
		return false, nil
	}

	if len(bio.LookingFor) == 0 {
		return false, nil
	}

	if !bio.Location.Valid || bio.Location.String == "" {
		return false, nil
	}

	if !bio.Latitude.Valid || !bio.Longitude.Valid {
		return false, nil
	}

	return true, nil
}
