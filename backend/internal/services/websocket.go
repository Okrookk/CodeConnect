package services

import (
	"log"
	"net/http"
	"sync"

	"github.com/gorilla/websocket"
)

// websocket message types
const (
	MessageTypeChat       = "chat"
	MessageTypeJoin       = "join"
	MessageTypeLeave      = "leave"
	MessageTypeError      = "error"
	MessageTypeTyping     = "typing"
	MessageTypeStopTyping = "stop_typing"
)

// Message represents websocket message
type Message struct {
	Type      string `json:"type"`
	UserID    int    `json:"user_id,omitempty"`
	TargetID  int    `json:"target_id,omitempty"`
	Content   string `json:"content,omitempty"`
	Timestamp string `json:"timestamp,omitempty"`
	Error     string `json:"error,omitempty"`
}

// Client represents ws client
type Client struct {
	Hub      *Hub
	Conn     *websocket.Conn
	Send     chan Message
	UserID   int
	Username string
}

// Hub maintains the set of active clients and broadcasts messages to them
type Hub struct {
	//Registered clients
	clients map[*Client]bool

	//register requests from clients
	register chan *Client

	//Unregister requests from clients
	unregister chan *Client

	//Inbound messages from clients
	broadcast chan Message

	// Mutex for thread safety
	mutex sync.RWMutex
}

// NewHub creates a new ws hub
func NewHub() *Hub {
	return &Hub{
		clients:    make(map[*Client]bool),
		register:   make(chan *Client),
		unregister: make(chan *Client),
		broadcast:  make(chan Message),
	}
}

// Run starts the hub
func (h *Hub) Run() {
	for {
		select {
		case client := <-h.register:
			h.mutex.Lock()
			h.clients[client] = true
			h.mutex.Unlock()

			log.Printf("Client registered: UserID=%d, Total clients=%d", client.UserID, len(h.clients))

		case client := <-h.unregister:
			h.mutex.Lock()
			if _, ok := h.clients[client]; ok {
				delete(h.clients, client)
				close(client.Send)
			}
			h.mutex.Unlock()

			log.Printf("Client unregister: UserID=%d, Total clients=%d", client.UserID, len(h.clients))

		case message := <-h.broadcast:
			h.mutex.RLock()
			for client := range h.clients {
				//only send to the target user or sender for chat and typing messages
				if message.Type == MessageTypeChat || message.Type == MessageTypeTyping || message.Type == MessageTypeStopTyping {
					if client.UserID == message.UserID || client.UserID == message.TargetID {
						select {
						case client.Send <- message:
						default:
							close(client.Send)
							delete(h.clients, client)
						}
					}
				} else {
					//Broadcast other message types to all clients
					select {
					case client.Send <- message:
					default:
						close(client.Send)
						delete(h.clients, client)
					}
				}
			}
			h.mutex.RUnlock()
		}
	}
}

// SendToUser sends message to a specific user
func (h *Hub) SendToUser(userID int, message Message) {
	h.mutex.RLock()
	defer h.mutex.RUnlock()

	for client := range h.clients {
		if client.UserID == userID {
			select {
			case client.Send <- message:
			default:
				close(client.Send)
				delete(h.clients, client)
			}
			break
		}
	}
}

// GetOnlineUsers returns list of online user id's
func (h *Hub) GetOnlineUsers() []int {
	h.mutex.RLock()
	defer h.mutex.RUnlock()

	var users []int
	for client := range h.clients {
		users = append(users, client.UserID)
	}
	return users
}

// IsUserOnline checks if user is online
func (h *Hub) IsUserOnline(userID int) bool {
	h.mutex.RLock()
	defer h.mutex.RUnlock()

	for client := range h.clients {
		if client.UserID == userID {
			return true
		}
	}
	return false
}

// BroadcastMessage sends a message to all relevant clients
func (h *Hub) BroadcastMessage(message Message) {
	h.broadcast <- message
}

// readPump pumps messages from the websockets connection to the hub
func (c *Client) readPump() {
	defer func() {
		c.Hub.unregister <- c
		c.Conn.Close()
	}()

	for {
		var msg Message
		err := c.Conn.ReadJSON(&msg)
		if err != nil {
			if websocket.IsUnexpectedCloseError(err, websocket.CloseGoingAway, websocket.CloseAbnormalClosure) {
				log.Printf("WebSocket error: %v", err)
			}
			break
		}

		// Set the sender's userID
		msg.UserID = c.UserID

		// Handle different message types
		switch msg.Type {
		case MessageTypeChat:
			//Validate chat message
			if msg.TargetID == 0 || msg.Content == "" {
				errorMsg := Message{
					Type:  MessageTypeError,
					Error: "Invalid chat message",
				}
				c.Send <- errorMsg
				continue
			}

			//broadcast the message
			c.Hub.broadcast <- msg

		case MessageTypeJoin:
			//user joined
			log.Printf("User %d joined chat", c.UserID)

		case MessageTypeLeave:
			// User left
			log.Printf("User %d left chat", c.UserID)

		case MessageTypeTyping, MessageTypeStopTyping:
			// Validate typing message
			if msg.TargetID == 0 {
				errorMsg := Message{
					Type:  MessageTypeError,
					Error: "Invalid typing message",
				}
				c.Send <- errorMsg
				continue
			}

			// Broadcast typing indicator message
			c.Hub.broadcast <- msg
		}
	}
}

// writePump pumps messages from the hub to the websocket connection
func (c *Client) writePump() {
	defer c.Conn.Close()

	for message := range c.Send {
		if err := c.Conn.WriteJSON(message); err != nil {
			log.Printf("WebSocket write error: %v", err)
			return
		}
	}
}

// ServeWS handles ws requests from clients
func ServeWS(hub *Hub, w http.ResponseWriter, r *http.Request, userID int, username string) {
	// Upgrade http.conncection to websocket
	upgrader := websocket.Upgrader{
		CheckOrigin: func(r *http.Request) bool {
			//allow connections from frontend
			return true
		},
	}

	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Printf("Websocket upgrade error: %v", err)
		return
	}

	//Create client
	client := &Client{
		Hub:      hub,
		Conn:     conn,
		Send:     make(chan Message, 250),
		UserID:   userID,
		Username: username,
	}

	// Register client
	client.Hub.register <- client

	//start goroutines for reading and writing
	go client.writePump()
	go client.readPump()
}
