package database

import (
	"fmt"

	"gitea.kood.tech/christianasseburg/match-me/internal/models"
)

func GetChats(userID int) ([]models.Chat, error) {
	var chats []models.Chat

	rows, err := DB.Query(`
		SELECT DISTINCT
			c.id,
			c.user_id,
			c.target_id,
			c.message,
			c.is_read,
			c.created_at
		FROM chats c
		WHERE c.user_id = $1 OR c.target_id = $1
		ORDER BY c.created_at DESC
	`, userID)

	if err != nil {
		return nil, fmt.Errorf("error querying chats: %v", err)
	}
	defer rows.Close()

	for rows.Next() {
		var chat models.Chat
		err := rows.Scan(&chat.ID, &chat.UserID, &chat.TargetID, &chat.Message, &chat.IsRead, &chat.CreatedAt)
		if err != nil {
			return nil, fmt.Errorf("error scanning chat: %v", err)
		}
		chats = append(chats, chat)
	}

	return chats, nil
}

func GetChatMessages(userID, targetID int) ([]models.Chat, error) {
	var messages []models.Chat

	rows, err := DB.Query(`
		SELECT
			c.id,
			c.user_id,
			c.target_id,
			c.message,
			c.is_read,
			c.created_at
		FROM chats c
		WHERE (c.user_id = $1 AND c.target_id = $2) OR (c.user_id = $2 AND c.target_id = $1)
		ORDER BY c.created_at ASC
	`, userID, targetID)

	if err != nil {
		return nil, fmt.Errorf("error querying messages: %v", err)
	}
	defer rows.Close()

	for rows.Next() {
		var message models.Chat
		err := rows.Scan(&message.ID, &message.UserID, &message.TargetID, &message.Message, &message.IsRead, &message.CreatedAt)
		if err != nil {
			return nil, fmt.Errorf("error scanning message: %v", err)
		}
		messages = append(messages, message)
	}
	return messages, nil
}

// GetChatMessagesPaginated returns paginated chat messages between two users
func GetChatMessagesPaginated(userID, targetID, limit, offset int) ([]models.Chat, int, error) {
	var messages []models.Chat
	var totalCount int

	// First, get total count of messages
	err := DB.QueryRow(`
		SELECT COUNT(*)
		FROM chats c
		WHERE (c.user_id = $1 AND c.target_id = $2) OR (c.user_id = $2 AND c.target_id = $1)
	`, userID, targetID).Scan(&totalCount)

	if err != nil {
		return nil, 0, fmt.Errorf("error counting messages: %v", err)
	}

	// Then get paginated messages
	rows, err := DB.Query(`
		SELECT
			c.id,
			c.user_id,
			c.target_id,
			c.message,
			c.is_read,
			c.created_at
		FROM chats c
		WHERE (c.user_id = $1 AND c.target_id = $2) OR (c.user_id = $2 AND c.target_id = $1)
		ORDER BY c.created_at ASC
		LIMIT $3 OFFSET $4
	`, userID, targetID, limit, offset)

	if err != nil {
		return nil, 0, fmt.Errorf("error querying paginated messages: %v", err)
	}
	defer rows.Close()

	for rows.Next() {
		var message models.Chat
		err := rows.Scan(&message.ID, &message.UserID, &message.TargetID, &message.Message, &message.IsRead, &message.CreatedAt)
		if err != nil {
			return nil, 0, fmt.Errorf("error scanning message: %v", err)
		}
		messages = append(messages, message)
	}

	return messages, totalCount, nil
}

func SendMessage(userID, targetID int, message string) (models.Chat, error) {
	var chat models.Chat

	err := DB.QueryRow(`
		INSERT INTO chats (user_id, target_id, message, is_read, created_at)
		VALUES ($1, $2, $3, false, NOW())
		RETURNING id, user_id, target_id, message, is_read, created_at
		`, userID, targetID, message).Scan(
		&chat.ID, &chat.UserID, &chat.TargetID, &chat.Message, &chat.IsRead, &chat.CreatedAt,
	)

	if err != nil {
		return chat, fmt.Errorf("error sending message: %v", err)
	}

	return chat, nil
}
