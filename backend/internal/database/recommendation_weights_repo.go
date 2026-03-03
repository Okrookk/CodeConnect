package database

import (
	"database/sql"
	"fmt"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

// GetRecommendationWeights gets user's recommendation weights, creates default if not exists
func GetRecommendationWeights(userID int) (models.RecommendationWeights, error) {
	var weights models.RecommendationWeights

	// Try to get existing weights
	err := DB.QueryRow(`
		SELECT id, user_id, location_weight, tech_weight, interest_weight, looking_for_weight, filter_by_primary_lang, wanted_primary_lang, created_at, updated_at
		FROM recommendation_weights 
		WHERE user_id = $1
	`, userID).Scan(
		&weights.ID, &weights.UserID, &weights.LocationWeight, &weights.TechWeight,
		&weights.InterestWeight, &weights.LookingForWeight, &weights.FilterByPrimaryLang, &weights.WantedPrimaryLang, &weights.CreatedAt, &weights.UpdatedAt,
	)

	if err != nil {
		if err == sql.ErrNoRows {
			// Return default weights if no custom weights are set
			return models.RecommendationWeights{
				UserID:              userID,
				LocationWeight:      0.40,
				TechWeight:          0.30,
				InterestWeight:      0.20,
				LookingForWeight:    0.10,
				FilterByPrimaryLang: false,
				WantedPrimaryLang:   sql.NullString{String: "", Valid: false},
			}, nil
		}
		return weights, fmt.Errorf("error getting recommendation weights: %v", err)
	}

	return weights, nil
}

// UpdateRecommendationWeights updates user's recommendation weights
func UpdateRecommendationWeights(userID int, req models.RecommendationWeights) (models.RecommendationWeights, error) {
	// Validate that weights sum to 1.0 (with floating point tolerance)
	totalWeight := req.LocationWeight + req.TechWeight + req.InterestWeight + req.LookingForWeight
	if totalWeight < 0.99 || totalWeight > 1.01 {
		return models.RecommendationWeights{}, fmt.Errorf("weights must sum to 1.0, got %f", totalWeight)
	}

	var weights models.RecommendationWeights

	// Try to update existing weights first
	err := DB.QueryRow(`
		UPDATE recommendation_weights 
		SET location_weight = $2, tech_weight = $3, interest_weight = $4, looking_for_weight = $5, filter_by_primary_lang = $6, wanted_primary_lang = $7, updated_at = CURRENT_TIMESTAMP
		WHERE user_id = $1
		RETURNING id, user_id, location_weight, tech_weight, interest_weight, looking_for_weight, filter_by_primary_lang, wanted_primary_lang, created_at, updated_at
	`, userID, req.LocationWeight, req.TechWeight, req.InterestWeight, req.LookingForWeight, req.FilterByPrimaryLang, req.WantedPrimaryLang).Scan(
		&weights.ID, &weights.UserID, &weights.LocationWeight, &weights.TechWeight,
		&weights.InterestWeight, &weights.LookingForWeight, &weights.FilterByPrimaryLang, &weights.WantedPrimaryLang, &weights.CreatedAt, &weights.UpdatedAt,
	)

	if err != nil {
		if err == sql.ErrNoRows {
			// No existing weights found, create new ones
			err = DB.QueryRow(`
				INSERT INTO recommendation_weights (user_id, location_weight, tech_weight, interest_weight, looking_for_weight, filter_by_primary_lang, wanted_primary_lang, created_at, updated_at)
				VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
				RETURNING id, user_id, location_weight, tech_weight, interest_weight, looking_for_weight, filter_by_primary_lang, wanted_primary_lang, created_at, updated_at
			`, userID, req.LocationWeight, req.TechWeight, req.InterestWeight, req.LookingForWeight, req.FilterByPrimaryLang, req.WantedPrimaryLang).Scan(
				&weights.ID, &weights.UserID, &weights.LocationWeight, &weights.TechWeight,
				&weights.InterestWeight, &weights.LookingForWeight, &weights.FilterByPrimaryLang, &weights.WantedPrimaryLang, &weights.CreatedAt, &weights.UpdatedAt,
			)
			if err != nil {
				return weights, fmt.Errorf("error creating recommendation weights: %v", err)
			}
		} else {
			return weights, fmt.Errorf("error updating recommendation weights: %v", err)
		}
	}

	return weights, nil
}
