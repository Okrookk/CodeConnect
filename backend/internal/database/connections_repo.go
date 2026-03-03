package database

import (
	"fmt"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

func GetConnectionsByUserID(userID int) ([]models.Connection, error) {
	// Query accepted connections and return full connection data
	rows, err := DB.Query(`
		SELECT 
			c.id,
			c.user_id,
			c.target_id,
			c.status,
			c.created_at,
			c.updated_at
		FROM connections c
		WHERE (c.user_id = $1 OR c.target_id = $1) AND c.status = 'accepted'
		ORDER BY c.created_at DESC
	`, userID)

	if err != nil {
		return []models.Connection{}, fmt.Errorf("failed to retrieve connections: %v", err)
	}
	defer rows.Close()

	var connections []models.Connection

	for rows.Next() {
		var connection models.Connection

		err := rows.Scan(
			&connection.ID,
			&connection.UserID,
			&connection.TargetID,
			&connection.Status,
			&connection.CreatedAt,
			&connection.UpdatedAt,
		)

		if err != nil {
			return []models.Connection{}, fmt.Errorf("failed to scan connection data: %v", err)
		}

		connections = append(connections, connection)
	}

	if err = rows.Err(); err != nil {
		return []models.Connection{}, fmt.Errorf("failed to iterate over connections: %v", err)
	}

	return connections, nil
}

func CreateConnection(userID, targetID int) (models.Connection, error) {
	var connection models.Connection

	// Check if connection already exists
	var existingID int
	err := DB.QueryRow(`
		SELECT id FROM connections 
		WHERE (user_id = $1 AND target_id = $2) OR (user_id = $2 AND target_id = $1)
	`, userID, targetID).Scan(&existingID)

	if err == nil {
		return connection, fmt.Errorf("connection already exists")
	}

	// Create new connection
	err = DB.QueryRow(`
		INSERT INTO connections (user_id, target_id, status, created_at, updated_at)
		VALUES ($1, $2, 'pending', NOW(), NOW())
		RETURNING id, user_id, target_id, status, created_at, updated_at
	`, userID, targetID).Scan(
		&connection.ID, &connection.UserID, &connection.TargetID,
		&connection.Status, &connection.CreatedAt, &connection.UpdatedAt,
	)

	if err != nil {
		return connection, fmt.Errorf("failed to create connection: %v", err)
	}

	return connection, nil
}

func UpdateConnectionStatus(connectionID int, status string) (models.Connection, error) {
	var connection models.Connection

	if status == "rejected" {
		// For rejected connections, delete the entry instead of updating status
		_, err := DB.Exec(`DELETE FROM connections WHERE id = $1`, connectionID)
		if err != nil {
			return connection, fmt.Errorf("failed to delete rejected connection: %v", err)
		}

		// Return empty connection for rejected (deleted) connections
		return connection, nil
	}

	// For accepted connections, update the status normally
	err := DB.QueryRow(`
		UPDATE connections 
		SET status = $1, updated_at = NOW()
		WHERE id = $2
		RETURNING id, user_id, target_id, status, created_at, updated_at
	`, status, connectionID).Scan(
		&connection.ID, &connection.UserID, &connection.TargetID,
		&connection.Status, &connection.CreatedAt, &connection.UpdatedAt,
	)

	if err != nil {
		return connection, fmt.Errorf("failed to update connection status: %v", err)
	}

	return connection, nil
}

func GetPendingRequests(userID int) ([]models.Connection, error) {
	// Query incoming pending connection requests
	rows, err := DB.Query(`
		SELECT 
			c.id,
			c.user_id,
			c.target_id,
			c.status,
			c.created_at,
			c.updated_at
		FROM connections c
		WHERE c.target_id = $1 AND c.status = 'pending'
		ORDER BY c.created_at DESC
	`, userID)

	if err != nil {
		return []models.Connection{}, fmt.Errorf("failed to retrieve pending requests: %v", err)
	}
	defer rows.Close()

	var connections []models.Connection

	for rows.Next() {
		var connection models.Connection

		err := rows.Scan(
			&connection.ID,
			&connection.UserID,
			&connection.TargetID,
			&connection.Status,
			&connection.CreatedAt,
			&connection.UpdatedAt,
		)

		if err != nil {
			return []models.Connection{}, fmt.Errorf("failed to scan pending request data: %v", err)
		}

		connections = append(connections, connection)
	}

	if err = rows.Err(); err != nil {
		return []models.Connection{}, fmt.Errorf("failed to iterate over pending requests: %v", err)
	}

	return connections, nil
}

func CheckConnection(userID, targetID int) (bool, error) {
	var count int
	err := DB.QueryRow(`
		SELECT COUNT(*) FROM connections
		WHERE ((user_id = $1 AND target_id = $2) OR (user_id = $2 and target_id = $1))
		AND status = 'accepted'
	`, userID, targetID).Scan(&count)

	if err != nil {
		return false, err
	}

	return count > 0, nil
}

func DeleteConnection(userID, connID int) (string, error) {
	// First check if the connection exists and user is part of it
	var exists bool
	err := DB.QueryRow(`
		SELECT EXISTS(
			SELECT 1 FROM connections 
			WHERE id = $1 
			AND (user_id = $2 OR target_id = $2)
			AND status = 'accepted'
		)`, connID, userID).Scan(&exists)

	if err != nil {
		return "Unable to check connection", err
	}

	if !exists {
		return "Connection not found or not authorized", fmt.Errorf("connection not found")
	}

	// Delete the connection
	_, err = DB.Exec(`
		DELETE FROM connections
		WHERE id = $1
		AND status = 'accepted'
		`, connID)

	if err != nil {
		return "Unable to delete connection", err
	}

	return "Connection removed successfully", nil
}

func GetOutgoingRequests(userID int) ([]models.Connection, error) {
	// Query outgoing pending connection requests
	rows, err := DB.Query(`
		SELECT 
			c.id,
			c.user_id,
			c.target_id,
			c.status,
			c.created_at,
			c.updated_at
		FROM connections c
		WHERE c.user_id = $1 AND c.status = 'pending'
		ORDER BY c.created_at DESC
	`, userID)

	if err != nil {
		return []models.Connection{}, fmt.Errorf("failed to retrieve outgoing requests: %v", err)
	}
	defer rows.Close()

	var connections []models.Connection

	for rows.Next() {
		var conn models.Connection
		err := rows.Scan(
			&conn.ID,
			&conn.UserID,
			&conn.TargetID,
			&conn.Status,
			&conn.CreatedAt,
			&conn.UpdatedAt,
		)
		if err != nil {
			return []models.Connection{}, fmt.Errorf("failed to scan outgoing request: %v", err)
		}
		connections = append(connections, conn)
	}

	if err = rows.Err(); err != nil {
		return []models.Connection{}, fmt.Errorf("error iterating outgoing requests: %v", err)
	}

	return connections, nil
}
