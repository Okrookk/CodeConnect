package database

import (
	"fmt"
	"math"
	"sort"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

type RecommendationScore struct {
	UserID   int      `json:"user_id"`
	Score    float64  `json:"score"`
	Reasons  []string `json:"reasons"`
	Distance float64  `json:"distance_km"`
}

func GetRecommendations(userID int, limit int) ([]RecommendationScore, error) {
	user, err := GetBioByUserID(userID)
	if err != nil {
		return nil, err
	}

	completedProfile, err := IsBioComplete(userID)
	if err != nil {
		return nil, err
	}
	if !completedProfile {
		return nil, fmt.Errorf("you must complete profile/bio before finding recommendations")
	}

	// Get user's custom weights
	weights, err := GetRecommendationWeights(userID)
	if err != nil {
		return nil, err
	}

	nearbyUsers, err := FindUsersWithinRadius(userID, user.MaxRadius)
	if err != nil {
		return nil, err
	}

	// Get dismissed user IDs
	dismissedIDs, err := GetDismissedUserIDs(userID)
	if err != nil {
		return nil, err
	}

	var recommendations []RecommendationScore
	for _, candidate := range nearbyUsers {
		// Skip if user has dismissed this candidate
		if isDismissed(candidate.UserID, dismissedIDs) {
			continue
		}

		// NEW: Filter by primary language if enabled
		if weights.FilterByPrimaryLang {
			// Both users must have a primary language set
			if !user.PrimProgLang.Valid || !candidate.PrimProgLang.Valid {
				continue // Skip if either user doesn't have a primary language
			}
			// Skip if primary languages don't match
			if user.PrimProgLang.String != candidate.PrimProgLang.String {
				continue
			}
		}

		// OLD FILTER (commented out - now handled above):
		// filterout := checkFilterOut(candidate, weights)
		// if filterout {
		// 	continue
		// }

		score := calculateRecommendationScoreWithWeights(user, candidate, weights)

		// Use only the weighted score (0.0-1.0, where 1.0 = 100% compatibility)
		// Score already includes location, tech, interests, and looking_for with proper weights
		if score.Score > 0.25 { // 25% minimum compatibility
			compatibilityPercent := score.Score * 100
			score.Reasons = append(score.Reasons, fmt.Sprintf("%.0f%% compatible", compatibilityPercent))
			recommendations = append(recommendations, score)
		}
	}

	sort.Slice(recommendations, func(i, j int) bool {
		return recommendations[i].Score > recommendations[j].Score
	})

	if len(recommendations) > limit {
		recommendations = recommendations[:limit]
	}

	return recommendations, nil
}

//func checkFilterOut(candidate models.Bio, weights models.RecommendationWeights) bool {
// OLD IMPLEMENTATION (commented out - required frontend to send WantedPrimaryLang):
// if weights.FilterByPrimaryLang && weights.WantedPrimaryLang.Valid {
// 	return weights.WantedPrimaryLang.String != candidate.PrimProgLang.String
// }

// NEW IMPLEMENTATION: Compare user's and candidate's primary languages directly
// This will be handled in the main recommendation loop where we have access to both users
//	return false
//}

// isDismissed checks if a user ID is in the dismissed list
func isDismissed(userID int, dismissedIDs []int) bool {
	for _, id := range dismissedIDs {
		if id == userID {
			return true
		}
	}
	return false
}

// GetDismissedUserIDs returns list of user IDs that have been dismissed
func GetDismissedUserIDs(userID int) ([]int, error) {
	rows, err := DB.Query(`
		SELECT dismissed_user_id 
		FROM dismissed_recommendations 
		WHERE user_id = $1
	`, userID)
	if err != nil {
		return nil, fmt.Errorf("error getting dismissed users: %v", err)
	}
	defer rows.Close()

	var dismissedIDs []int
	for rows.Next() {
		var id int
		if err := rows.Scan(&id); err != nil {
			return nil, fmt.Errorf("error scanning dismissed user: %v", err)
		}
		dismissedIDs = append(dismissedIDs, id)
	}

	return dismissedIDs, nil
}

// DismissRecommendation adds a user to the dismissed list
func DismissRecommendation(userID, dismissedUserID int) error {
	_, err := DB.Exec(`
		INSERT INTO dismissed_recommendations (user_id, dismissed_user_id, dismissed_at)
		VALUES ($1, $2, CURRENT_TIMESTAMP)
		ON CONFLICT (user_id, dismissed_user_id) DO NOTHING
	`, userID, dismissedUserID)

	if err != nil {
		return fmt.Errorf("error dismissing recommendation: %v", err)
	}

	return nil
}

// calculateRecommendationScoreWithWeights calculates recommendation score using custom weights
func calculateRecommendationScoreWithWeights(user, candidate models.Bio, weights models.RecommendationWeights) RecommendationScore {
	score := RecommendationScore{
		UserID:  candidate.UserID,
		Reasons: []string{},
	}

	distance := haversineDistance(user.Latitude.Float64, user.Longitude.Float64,
		candidate.Latitude.Float64, candidate.Longitude.Float64)
	locationScore := math.Max(0, 1.0-(distance/float64(user.MaxRadius)))
	score.Score += locationScore * weights.LocationWeight
	score.Distance = distance

	if locationScore > 0.7 {
		score.Reasons = append(score.Reasons, "Nearby user")
	} else if distance <= float64(user.MaxRadius) && locationScore > 0.1 {
		score.Reasons = append(score.Reasons, "Within range")
	}

	techScore := calculateTechCompatibility(user, candidate)
	score.Score += techScore * weights.TechWeight

	if techScore > 0.6 {
		score.Reasons = append(score.Reasons, "Similar techs")
	}

	interestScore := calculateInterestCompatibility(user, candidate)
	score.Score += interestScore * weights.InterestWeight

	if interestScore > 0.5 {
		score.Reasons = append(score.Reasons, "Common interests")
	}

	lookingForScore := calculateLookingForCompatibility(user, candidate)
	score.Score += lookingForScore * weights.LookingForWeight

	if lookingForScore > 0.6 {
		score.Reasons = append(score.Reasons, "Looking for same things")
	}

	return score
}
