package database

import (
	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

func calculateTechCompatibility(user, candidate models.Bio) float64 {
	userTechs := user.TechStacks
	candidateTechs := candidate.TechStacks

	// Handle empty arrays
	if len(userTechs) == 0 && len(candidateTechs) == 0 {
		return 1.0
	}
	if len(userTechs) == 0 || len(candidateTechs) == 0 {
		return 0.0
	}

	// Count common technologies
	commonCount := 0
	for _, userTech := range userTechs {
		for _, candidateTech := range candidateTechs {
			if userTech == candidateTech {
				commonCount++
				break
			}
		}
	}

	minSize := len(userTechs)
	if len(candidateTechs) < minSize {
		minSize = len(candidateTechs)
	}

	if minSize == 0 {
		return 1.0
	}

	return float64(commonCount) / float64(minSize)
}

func calculateInterestCompatibility(user, candidate models.Bio) float64 {
	userInterests := user.Interests
	candidateInterests := candidate.Interests

	// Handle empty arrays
	if len(userInterests) == 0 && len(candidateInterests) == 0 {
		return 1.0
	}
	if len(userInterests) == 0 || len(candidateInterests) == 0 {
		return 0.0
	}

	// Count common interests
	commonCount := 0
	for _, userTech := range userInterests {
		for _, candidateTech := range candidateInterests {
			if userTech == candidateTech {
				commonCount++
				break
			}
		}
	}

	minSize := len(userInterests)
	if len(candidateInterests) < minSize {
		minSize = len(candidateInterests)
	}

	if minSize == 0 {
		return 1.0
	}

	return float64(commonCount) / float64(minSize)
}

func calculateLookingForCompatibility(user, candidate models.Bio) float64 {
	userLookingfor := user.LookingFor
	candidateLookingfor := candidate.LookingFor

	// Handle empty arrays
	if len(userLookingfor) == 0 && len(candidateLookingfor) == 0 {
		return 1.0
	}
	if len(userLookingfor) == 0 || len(candidateLookingfor) == 0 {
		return 0.0
	}

	// Count common interests
	commonCount := 0
	for _, userTech := range userLookingfor {
		for _, candidateTech := range candidateLookingfor {
			if userTech == candidateTech {
				commonCount++
				break
			}
		}
	}

	minSize := len(userLookingfor)
	if len(candidateLookingfor) < minSize {
		minSize = len(candidateLookingfor)
	}

	if minSize == 0 {
		return 1.0
	}

	return float64(commonCount) / float64(minSize)
}
