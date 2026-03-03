package database

import (
	"fmt"
	"math"
	"sort"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

// FindUsersWithinRadius finds users within specified radius (in kilometers)
// If radiusKm is 0, uses user's own max_radius from profile
func FindUsersWithinRadius(userID int, radiusKm int) ([]models.Bio, error) {
	// First get the user's coordinates and radius
	var userLat, userLon float64
	var userRadius int
	err := DB.QueryRow(`
		SELECT latitude, longitude, max_radius 
		FROM bios 
		WHERE user_id = $1
	`, userID).Scan(&userLat, &userLon, &userRadius)
	if err != nil {
		return nil, fmt.Errorf("error getting user coordinates: %v", err)
	}

	// Use provided radius or user's own radius
	targetRadius := radiusKm
	if radiusKm == 0 {
		targetRadius = userRadius
	}

	// Get all users with coordinates
	rows, err := DB.Query(`
		SELECT b.*
		FROM bios b
		WHERE b.user_id != $1 
		AND b.latitude IS NOT NULL 
		AND b.longitude IS NOT NULL
	`, userID)
	if err != nil {
		return nil, fmt.Errorf("error finding users: %v", err)
	}
	defer rows.Close()

	var bios []models.Bio
	for rows.Next() {
		var bio models.Bio
		err := rows.Scan(
			&bio.ID, &bio.UserID, &bio.TechStacks, &bio.PrimProgLang, &bio.ExperienceLvl,
			&bio.Interests, &bio.LookingFor,
			&bio.Location, &bio.Latitude, &bio.Longitude,
			&bio.MaxRadius, &bio.UpdatedAt,
		)
		if err != nil {
			return nil, fmt.Errorf("error scanning bio: %v", err)
		}

		// Calculate distance using Go function
		distance := haversineDistance(userLat, userLon, bio.Latitude.Float64, bio.Longitude.Float64)
		if distance <= float64(targetRadius) {
			bios = append(bios, bio)
		}
	}

	// Sort by distance (closest first)
	sort.Slice(bios, func(i, j int) bool {
		distI := haversineDistance(userLat, userLon, bios[i].Latitude.Float64, bios[i].Longitude.Float64)
		distJ := haversineDistance(userLat, userLon, bios[j].Latitude.Float64, bios[j].Longitude.Float64)
		return distI < distJ
	})

	return bios, nil
}

// CalculateDistance calculates distance between two users in kilometers
func CalculateDistance(userID1, userID2 int) (float64, error) {
	query := `
		SELECT 
			(SELECT latitude FROM bios WHERE user_id = $1) as lat1,
			(SELECT longitude FROM bios WHERE user_id = $1) as lon1,
			(SELECT latitude FROM bios WHERE user_id = $2) as lat2,
			(SELECT longitude FROM bios WHERE user_id = $2) as lon2
	`

	var lat1, lon1, lat2, lon2 float64
	err := DB.QueryRow(query, userID1, userID2).Scan(&lat1, &lon1, &lat2, &lon2)
	if err != nil {
		return 0, fmt.Errorf("error getting coordinates: %v", err)
	}

	// Haversine formula to calculate distance between two points on Earth
	distance := haversineDistance(lat1, lon1, lat2, lon2)
	return distance, nil
}

// haversineDistance calculates distance between two points on Earth using Haversine formula
func haversineDistance(lat1, lon1, lat2, lon2 float64) float64 {
	const R = 6371 // Earth's radius in kilometers

	// Convert to radians
	lat1Rad := lat1 * math.Pi / 180
	lat2Rad := lat2 * math.Pi / 180
	deltaLat := (lat2 - lat1) * math.Pi / 180
	deltaLon := (lon2 - lon1) * math.Pi / 180

	// Haversine formula
	a := math.Sin(deltaLat/2)*math.Sin(deltaLat/2) +
		math.Cos(lat1Rad)*math.Cos(lat2Rad)*
			math.Sin(deltaLon/2)*math.Sin(deltaLon/2)
	c := 2 * math.Atan2(math.Sqrt(a), math.Sqrt(1-a))

	return R * c
}

// UpdateUserLocation updates user's location and geometry
func UpdateUserLocation(userID int, latitude, longitude float64, location string) error {
	fmt.Printf("DEBUG: UpdateUserLocation - userID: %d, lat: %f, lon: %f, location: %s\n", userID, latitude, longitude, location)

	query := `
		UPDATE bios 
		SET latitude = $2, longitude = $3, location = $4, 
		    updated_at = CURRENT_TIMESTAMP
		WHERE user_id = $1
	`

	fmt.Printf("DEBUG: UpdateUserLocation - SQL query: %s\n", query)
	fmt.Printf("DEBUG: UpdateUserLocation - args: userID=%d, lat=%f, lon=%f, loc=%s\n", userID, latitude, longitude, location)

	_, err := DB.Exec(query, userID, latitude, longitude, location)
	if err != nil {
		fmt.Printf("DEBUG: UpdateUserLocation - SQL error: %v\n", err)
		return fmt.Errorf("error updating user location: %v", err)
	}

	fmt.Printf("DEBUG: UpdateUserLocation - Success!\n")
	return nil
}
