FROM golang:1.24.6-alpine3.22

WORKDIR /app

# Install git and ca-certificates
RUN apk add --no-cache git ca-certificates

# Copy go mod files
COPY go.mod go.sum ./

# Download dependencies
RUN go mod download

# Copy source code
COPY . .

# Build the application
RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o main ./cmd/server

# Build the user generation script
RUN CGO_ENABLED=0 GOOS=linux go build -o seed_users -tags generate ./scripts/generate_users.go

# Build the database reset script
RUN CGO_ENABLED=0 GOOS=linux go build -o reset_db -tags reset  ./scripts/database_reset.go

# Use a minimal alpine image for the final stage
FROM alpine:latest

# Install ca-certificates and bash
RUN apk --no-cache add ca-certificates bash

WORKDIR /root/

# Copy the binary from the build stage
COPY --from=0 /app/main .

# Copy the compiled scripts
COPY --from=0 /app/seed_users /usr/local/bin/seed_users
COPY --from=0 /app/reset_db /usr/local/bin/reset_db

# Make sure it's executable
RUN chmod +x /usr/local/bin/seed_users
RUN chmod +x /usr/local/bin/reset_db

# Script data
COPY scripts/finnish_cities.json /app/scripts/finnish_cities.json

# Expose port
EXPOSE 8080

# Run the binary
CMD ["./main"]
