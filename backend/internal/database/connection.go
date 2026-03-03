package database

import (
	"database/sql"
	"fmt"
	"log"
	"os"
	"time"

	_ "github.com/lib/pq"
)

var DB *sql.DB

func Connect() error {
	host := os.Getenv("DB_HOST")
	port := os.Getenv("DB_PORT")
	user := os.Getenv("DB_USER")
	password := os.Getenv("DB_PASSWORD")
	dbname := os.Getenv("DB_NAME")

	if host == "" {
		host = "localhost"
	}
	if port == "" {
		port = "5432"
	}
	if user == "" {
		user = "postgres"
	}
	if password == "" {
		password = "password"
	}
	if dbname == "" {
		dbname = "match_me"
	}

	connStr := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=disable",
		host, port, user, password, dbname)

	var err error
	DB, err = sql.Open("postgres", connStr)
	if err != nil {
		return fmt.Errorf("error opening database: %v", err)
	}

	// Retry connection every 10 seconds for up to 5 minutes
	timeout := time.After(5 * time.Minute)
	ticker := time.NewTicker(10 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-timeout:
			return fmt.Errorf("failed to connect to database after 5 minutes")
		case <-ticker.C:
			err = DB.Ping()
			if err == nil {
				log.Println("Successfully connected to PostgreSQL database")
				DB.SetMaxOpenConns(25)
				DB.SetMaxIdleConns(25)
				DB.SetConnMaxLifetime(5 * time.Minute)
				return nil
			}
			log.Printf("Error connecting to database: %v. Retrying in 10 seconds...", err)
		}
	}
}

func Close() {
	if DB != nil {
		DB.Close()
	}
}
