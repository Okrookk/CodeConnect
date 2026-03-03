package services

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"
)

// represents the response from the OpenStreetMap Nominatim
type GeocodingResult struct {
	Lat         string `json:"lat"`
	Lon         string `json:"lon"`
	DisplayName string `json:"display_name"`
}

// GeocodingService provides geocoding functionality
type GeocodingService struct {
	baseURL    string
	httpClient *http.Client
}

type ReverseGeocodingService struct {
	baseURL    string
	httpClient *http.Client
}

// crate new geocoding service
func NewGeocodingService() *GeocodingService {
	return &GeocodingService{
		baseURL: "https://nominatim.openstreetmap.org/search",
		httpClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}
func NewReverseGeocodingService() *ReverseGeocodingService {
	return &ReverseGeocodingService{
		baseURL: "https://nominatim.openstreetmap.org/reverse",
		httpClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

// GeocodeCityName converts city name to coordinates using OpenStreetMap API
func (s *GeocodingService) GeocodeCityName(cityName string) (*GeocodingResult, error) {
	//build query parameters
	params := url.Values{}
	params.Add("q", cityName)
	params.Add("format", "json")
	params.Add("limit", "1")
	params.Add("addressdetails", "1")

	// Make request
	req, err := http.NewRequest("GET", s.baseURL+"?"+params.Encode(), nil)
	if err != nil {
		return nil, fmt.Errorf("error creating request: %v", err)
	}

	// Add user-agent header ( required by Nominatim)
	req.Header.Set("User-Agent", "MatchMe-app/1.0")

	//execute req
	resp, err := s.httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("error making request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("API returned status: %d", resp.StatusCode)
	}

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("error reading response: %v", err)
	}

	var results []GeocodingResult
	if err := json.Unmarshal(body, &results); err != nil {
		return nil, fmt.Errorf("error parsing JSON: %v", err)
	}

	if len(results) == 0 {
		return nil, fmt.Errorf("no results found for city: %s", cityName)
	}

	return &results[0], nil
}

// ReverseGeocoding
func (s *ReverseGeocodingService) ReverseGeocode(lat, lon float64) (string, error) {
	//build query params
	params := url.Values{}
	params.Add("lat", fmt.Sprintf("%f", lat))
	params.Add("lon", fmt.Sprintf("%f", lon))
	params.Add("format", "json")
	params.Add("limit", "1")
	params.Add("addressdetails", "1")

	req, err := http.NewRequest("GET", s.baseURL+"?"+params.Encode(), nil)
	if err != nil {
		return "", fmt.Errorf("error making request %v", err)
	}

	req.Header.Set("User-Agent", "MatchMe-app/1.0")
	resp, err := s.httpClient.Do(req)
	if err != nil {
		return "", fmt.Errorf("error making request %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("API returned status: %d", resp.StatusCode)
	}

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", fmt.Errorf("error reading response %v", err)
	}

	var result GeocodingResult

	if err := json.Unmarshal(body, &result); err != nil {
		return "", fmt.Errorf("error parsing JSON: %v", err)
	}

	// Tarkista että result ei ole tyhjä
	if result.DisplayName == "" {
		return "", fmt.Errorf("no results found for coordinates %v, %v", lat, lon)
	}

	return result.DisplayName, nil

}

func (s *GeocodingService) GetSupportedCities() map[string]struct {
	Latitude  float64
	Longitude float64
} {
	return map[string]struct {
		Latitude  float64
		Longitude float64
	}{
		"helsinki":     {60.1699, 24.9384},
		"tampere":      {61.4978, 23.7610},
		"turku":        {60.4518, 22.2666},
		"oulu":         {65.0121, 25.4651},
		"espoo":        {60.2055, 24.6559},
		"vantaa":       {60.2934, 25.0378},
		"jyväskylä":    {62.2380, 25.7460},
		"lahti":        {60.9920, 25.6600},
		"kuopio":       {63.0000, 27.6667},
		"pori":         {61.4920, 21.7980},
		"lappeenranta": {61.0580, 28.1900},
		"vaasa":        {63.0960, 21.6160},
		"joensuu":      {62.6000, 29.7667},
		"rovaniemi":    {66.5000, 25.7167},
		"seinäjoki":    {62.8000, 22.8000},
	}
}

func (s *GeocodingService) IsHardcodedCity(cityName string) (bool, float64, float64) {
	cities := s.GetSupportedCities()
	if coords, exists := cities[cityName]; exists {
		return true, coords.Latitude, coords.Longitude
	}
	return false, 0, 0
}

// IsHardcodedCoordinates checks if given coordinates match any hardcoded city
// Returns (isHardcoded, cityName) if found, (false, "") if not found
func (s *GeocodingService) IsHardcodedCoordinates(lat, lon float64) (bool, string) {
	cities := s.GetSupportedCities()

	// Tolerance for coordinate matching (in degrees)
	const tolerance = 0.1

	for cityName, coords := range cities {
		// Check if coordinates are within tolerance
		if abs(lat-coords.Latitude) <= tolerance && abs(lon-coords.Longitude) <= tolerance {
			return true, cityName
		}
	}
	return false, ""
}

// abs returns absolute value of float64
func abs(x float64) float64 {
	if x < 0 {
		return -x
	}
	return x
}
