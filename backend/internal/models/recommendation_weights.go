package models

import (
	"database/sql"
	"time"
)

// RecommendationWeights represents user's custom weighting preferences for recommendations
type RecommendationWeights struct {
	ID                  int            `json:"id" db:"id"`
	UserID              int            `json:"user_id" db:"user_id"`
	LocationWeight      float64        `json:"location_weight" db:"location_weight"`
	TechWeight          float64        `json:"tech_weight" db:"tech_weight"`
	InterestWeight      float64        `json:"interest_weight" db:"interest_weight"`
	LookingForWeight    float64        `json:"looking_for_weight" db:"looking_for_weight"`
	FilterByPrimaryLang bool           `json:"filter_by_primary_lang" db:"filter_by_primary_lang"`
	WantedPrimaryLang   sql.NullString `json:"wanted_primary_lang" db:"wanted_primary_lang"`
	CreatedAt           time.Time      `json:"created_at" db:"created_at"`
	UpdatedAt           time.Time      `json:"updated_at" db:"updated_at"`
}

// UpdateRecommendationWeightsRequest is used for API requests
type UpdateRecommendationWeightsRequest struct {
	LocationWeight      float64 `json:"location_weight" binding:"required,min=0,max=1"`
	TechWeight          float64 `json:"tech_weight" binding:"required,min=0,max=1"`
	InterestWeight      float64 `json:"interest_weight" binding:"required,min=0,max=1"`
	LookingForWeight    float64 `json:"looking_for_weight" binding:"required,min=0,max=1"`
	FilterByPrimaryLang bool    `json:"filter_by_primary_lang"`
	WantedPrimaryLang   string  `json:"wanted_primary_lang"` // Empty string when not provided
}
