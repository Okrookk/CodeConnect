//go:build generate
// +build generate

package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"math/rand"
	"os"
	"strings"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"

	"github.com/bxcodec/faker/v4"
	_ "github.com/lib/pq"
	"golang.org/x/crypto/bcrypt"
)

type City struct {
	Name      string  `json:"name"`
	Latitude  float64 `json:"latitude"`
	Longitude float64 `json:"longitude"`
}

var (
	techStacks = []string{"Python", "Go", "JavaScript", "TypeScript", "C++", "C#", "SQL", "Ruby", "Java", "Swift", "PHP", "Rust"}
	//interests      = []string{"AI", "Web Development", "Game Dev", "Mobile Apps", "Data Science", "Cybersecurity"}
	interests = []string{"Web Development", "AI", "Game Development", "Mobile Apps", "Data Science", "DevOps", "UI/UX"}
	//lookingFor     = []string{"Pair Programming", "Project Building", "Studying", "Networking", "Mentoring"}
	lookingFor     = []string{"Pair Programming", "Project Building", "Mentorship", "Study Buddy", "Code Reviews", "Hackathons"}
	experienceLvls = []string{"Trainee", "Junior", "Mid", "Senior", "Lead"}
)

func randomSubset(list []string, max int) []string {
	n := rand.Intn(max) + 1
	subset := make([]string, 0, n)
	perm := rand.Perm(len(list))
	for i := 0; i < n; i++ {
		subset = append(subset, list[perm[i]])
	}
	return subset
}

func loadCities(filename string) ([]City, error) {
	file, err := os.Open(filename)
	if err != nil {
		return nil, err
	}
	defer file.Close()

	bytes, err := io.ReadAll(file)
	if err != nil {
		return nil, err
	}

	var cities []City
	err = json.Unmarshal(bytes, &cities)
	return cities, err
}

func main() {
	// Try Docker path first, fall back to local path
	citiesPath := "/app/scripts/finnish_cities.json"
	if _, err := os.Stat(citiesPath); os.IsNotExist(err) {
		citiesPath = "finnish_cities.json"
	}

	cities, err := loadCities(citiesPath)
	if err != nil {
		log.Fatalf("Failed to load cities: %v", err)
	}

	// Connect to database
	if err := database.Connect(); err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer database.Close()

	db := database.DB

	// Get the current number of users to ensure unique email and username
	var currentUserCount int
	err = db.QueryRow(`SELECT COUNT(*) FROM users`).Scan(&currentUserCount)
	if err != nil {
		log.Fatal(err)
	}

	if currentUserCount >= 900 {
		log.Fatal("This script can be used to seed at most 900 users.")
	}

	for i := 0; i < 100; i++ {
		userIndex := currentUserCount + i + 1
		domain := "fake.email"
		email := fmt.Sprintf("user%03d", userIndex) + "@" + domain
		password := fmt.Sprintf("Password%03d!", userIndex)
		hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)

		var userID int // To retrieve the auto-generated key
		err := db.QueryRow(`INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id`, email, string(hashedPassword)).Scan(&userID)
		if err != nil {
			log.Fatal(err)
		}

		log.Printf("Created user id user%03d with email %s and password %s", userID, email, password)

		firstName := faker.FirstName()
		lastName := faker.LastName()
		username := fmt.Sprintf("user%03d", userID) // Ensure unique username
		aboutMe := faker.Sentence()

		_, err = db.Exec(`INSERT INTO profiles (user_id, first_name, last_name, username, about_me, profile_pic) VALUES ($1, $2, $3, $4, $5, $6)`,
			userID, firstName, lastName, username, aboutMe, "")
		if err != nil {
			log.Fatal(err)
		}

		city := cities[rand.Intn(len(cities))]
		maxRadius := rand.Intn(90) + 10

		_, err = db.Exec(`INSERT INTO bios (
			user_id, techstacks, primproglang, experiencelvl, interests,
			looking_for, location, latitude, longitude, max_radius
		) VALUES (
			$1, $2, $3, $4, $5,
			$6, $7, $8, $9, $10
		)`,
			userID,
			pqArray(randomSubset(techStacks, 4)),
			techStacks[rand.Intn(len(techStacks))],
			experienceLvls[rand.Intn(len(experienceLvls))],
			pqArray(randomSubset(interests, 3)),
			pqArray(randomSubset(lookingFor, 2)),
			city.Name, city.Latitude, city.Longitude, maxRadius,
		)
		if err != nil {
			log.Fatal(err)
		}
	}

	// Query to retrieve all user IDs
	rows, err := db.Query("SELECT id FROM users")
	if err != nil {
		log.Fatal(err)
	}
	defer rows.Close()

	// Slice to hold the IDs
	var ids []int

	// Iterate through the rows
	for rows.Next() {
		var id int
		if err := rows.Scan(&id); err != nil {
			log.Fatal(err)
		}
		ids = append(ids, id)
	}

	// Check for errors from iterating over rows
	if err := rows.Err(); err != nil {
		log.Fatal(err)
	}

	for i := 0; i < 100; i++ {
		userID := ids[len(ids)-100+i]
		// Create random connections
		numTargets := rand.Intn(5)
		targetIDs := make(map[int]string)
		for len(targetIDs) < numTargets {
			targetID := ids[rand.Intn(len(ids))]
			if targetID != userID {
				// Check if the connection already exists
				var exists bool
				err = db.QueryRow(`
					SELECT EXISTS(
						SELECT 1 FROM connections
						WHERE (user_id = $1 AND target_id = $2)
							OR (user_id = $2 AND target_id = $1)
					)`, userID, targetID).Scan(&exists)
				if err != nil {
					log.Fatal(err)
				}

				// If the connection does not exist, insert it
				if !exists {
					randomValue := rand.Intn(100)
					status := "pending"
					if randomValue < 40 {
						status = "accepted"
					} else if randomValue > 90 {
						status = "rejected"
					}
					targetIDs[targetID] = status // Ensure uniqueness
				}
			}
		}

		// Insert connections
		for targetID, status := range targetIDs {
			_, err = db.Exec(`
			  INSERT INTO connections (user_id, target_id, status)
				VALUES ($1, $2, $3)`,
				userID, targetID, status,
			)
			if err != nil {
				log.Fatal(err)
			}
			if status == "accepted" {
				messageCount := rand.Intn(5) + 1 // between 1 and 5
				// Create a slice to hold the SQL values
				var values []interface{}
				var placeholders []string

				for i := 0; i < messageCount; i++ {
					message := faker.Sentence()
					if i%2 != 0 {
						// For odd messages, swap userID and targetID
						values = append(values, targetID, userID, message)
					} else {
						values = append(values, userID, targetID, message)
					}
					// Create a placeholder for the current message
					placeholders = append(placeholders, fmt.Sprintf("($%d, $%d, $%d)", i*3+1, i*3+2, i*3+3))
				}

				// Prepare the SQL statement for batch insertion
				query := fmt.Sprintf(
					"INSERT INTO chats (user_id, target_id, message) VALUES %s",
					strings.Join(placeholders, ", "),
				)

				// Execute the batch insert
				_, err := db.Exec(query, values...)
				if err != nil {
					log.Fatal(err)
				}
			}
		}
	}

	log.Println("✅ Successfully seeded 100 fake users.")
}

// pqArray is a helper to convert Go slices to PostgreSQL array syntax
func pqArray(arr []string) string {
	quoted := make([]string, len(arr))
	for i, val := range arr {
		quoted[i] = fmt.Sprintf("\"%s\"", val)
	}
	return fmt.Sprintf("{%s}", strings.Join(quoted, ","))
}
