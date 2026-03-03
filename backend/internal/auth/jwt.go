package auth

import (
	"errors"
	"fmt"
	"log"
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type Claims struct {
	UserID int    `json:"user_id"`
	Email  string `json:"email"`
	jwt.RegisteredClaims
}

func GenerateToken(userID int, email string) (string, error) {
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		secret = "your-super-secret-jwt-key-change-this-in-production"
	}

	log.Printf("DEBUG: GenerateToken - Using secret: %s", secret)
	fmt.Fprintf(os.Stdout, "DEBUG: GenerateToken - Using secret: %s\n", secret)

	claims := Claims{
		UserID: userID,
		Email:  email,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			NotBefore: jwt.NewNumericDate(time.Now()),
		},
	}

	log.Printf("DEBUG: GenerateToken - Claims: %+v", claims)
	fmt.Fprintf(os.Stdout, "DEBUG: GenerateToken - Claims: %+v\n", claims)

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(secret))
}

func ValidateToken(tokenString string) (*Claims, error) {
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		secret = "your-super-secret-jwt-key-change-this-in-production"
	}

	log.Printf("DEBUG: ValidateToken - Using secret: %s", secret)
	fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Using secret: %s\n", secret)
	log.Printf("DEBUG: ValidateToken - Token string: %s", tokenString)
	fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Token string: %s\n", tokenString)

	token, err := jwt.ParseWithClaims(tokenString, &Claims{}, func(token *jwt.Token) (interface{}, error) {
		log.Printf("DEBUG: ValidateToken - Parsing token with method: %v", token.Method)
		fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Parsing token with method: %v\n", token.Method)
		return []byte(secret), nil
	})

	if err != nil {
		log.Printf("DEBUG: ValidateToken - Parse error: %v", err)
		fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Parse error: %v\n", err)
		return nil, err
	}

	log.Printf("DEBUG: ValidateToken - Token parsed successfully, valid: %v", token.Valid)
	fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Token parsed successfully, valid: %v\n", token.Valid)

	if claims, ok := token.Claims.(*Claims); ok && token.Valid {
		log.Printf("DEBUG: ValidateToken - Claims extracted: %+v", claims)
		fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Claims extracted: %+v\n", claims)
		return claims, nil
	}

	log.Printf("DEBUG: ValidateToken - Claims extraction failed or token invalid")
	fmt.Fprintf(os.Stdout, "DEBUG: ValidateToken - Claims extraction failed or token invalid\n")
	return nil, errors.New("invalid token")
}
