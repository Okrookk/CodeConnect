//go:build reset
// +build reset

package main

import (
	"log"
	"os"
	"path/filepath"

	"gitea.kood.tech/christianasseburg/match-me/internal/database"
)

func main() {
	// Connect to database
	if err := database.Connect(); err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer database.Close()

	db := database.DB

	// Disable foreign key checks
	_, err := db.Exec(`SET session_replication_role = 'replica';`)
	if err != nil {
		log.Fatal(err)
	}

	// Truncate tables in the correct order
	tables := []string{
		"chats",
		"connections",
		"bios",
		"profiles",
		"users",
	}

	for _, table := range tables {
		_, err := db.Exec(`TRUNCATE TABLE ` + table + ` CASCADE;`)
		if err != nil {
			log.Fatalf("Failed to truncate table %s: %v", table, err)
		}
		log.Printf("✅ Successfully truncated table: %s", table)
	}

	// Re-enable foreign key checks
	_, err = db.Exec(`SET session_replication_role = 'origin';`)
	if err != nil {
		log.Fatal(err)
	}

	// Reset sequences to start from 1
	sequences := []string{
		"users_id_seq",
		"profiles_id_seq",
		"bios_id_seq",
		"connections_id_seq",
		"chats_id_seq",
	}

	for _, seq := range sequences {
		_, err := db.Exec(`ALTER SEQUENCE ` + seq + ` RESTART WITH 1;`)
		if err != nil {
			log.Printf("Warning: Failed to reset sequence %s: %v", seq, err)
		} else {
			log.Printf("✅ Successfully reset sequence: %s", seq)
		}
	}

	// Delete all files in /app/uploads, ignore any errors
	uploadsRoot := "/app/uploads"
	err = filepath.Walk(uploadsRoot, func(path string, info os.FileInfo, walkErr error) error {
		if walkErr != nil {
			// ignore errors while walking
			return nil
		}
		if info == nil {
			return nil
		}
		if !info.IsDir() {
			_ = os.Remove(path) // ignore error as requested
		}
		return nil
	})
	if err != nil {
		// Walk returns error only on extremely rare conditions; ignore it per request,
		// but log at debug level (here we just print).
		log.Printf("warning: walk finished with error: %v", err)
	}

	log.Println("✅ All data has been wiped from the database.")
	log.Println("✅ Attempted to delete all files under /app/uploads (errors ignored).")
}
