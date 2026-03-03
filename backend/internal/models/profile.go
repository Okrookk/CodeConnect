package models

import (
	"database/sql"
	"time"

	"github.com/lib/pq"
)

type Profile struct {
	ID         int            `json:"id" db:"id"`
	UserID     int            `json:"user_id" db:"user_id"`
	FirstName  sql.NullString `json:"first_name" db:"first_name"`
	LastName   sql.NullString `json:"last_name" db:"last_name"`
	Username   string         `json:"username" db:"username"`
	AboutMe    sql.NullString `json:"about_me" db:"about_me"`
	ProfilePic sql.NullString `json:"profile_pic" db:"profile_pic"`
	UpdatedAt  time.Time      `json:"updated_at" db:"updated_at"`
}

type Bio struct {
	ID            int             `json:"id" db:"id"`
	UserID        int             `json:"user_id" db:"user_id"`
	TechStacks    pq.StringArray  `json:"tech_stacks" db:"techstacks"`
	PrimProgLang  sql.NullString  `json:"prim_prog_lang" db:"primproglang"`
	ExperienceLvl sql.NullString  `json:"experience_level" db:"experiencelvl"`
	Interests     pq.StringArray  `json:"interests" db:"interests"`
	LookingFor    pq.StringArray  `json:"looking_for" db:"looking_for"`
	Location      sql.NullString  `json:"location" db:"location"`
	Latitude      sql.NullFloat64 `json:"latitude" db:"latitude"`
	Longitude     sql.NullFloat64 `json:"longitude" db:"longitude"`
	MaxRadius     int             `json:"max_radius" db:"max_radius"`
	UpdatedAt     time.Time       `json:"updated_at" db:"updated_at"`
}
