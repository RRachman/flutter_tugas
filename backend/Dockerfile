FROM golang:1.23-alpine

WORKDIR /app

# Install git
RUN apk add --no-cache git

# Proxy setting
ENV GOPROXY=https://proxy.golang.org,direct

# Copy codingan
COPY . .

# --- JURUS PALU GODAM: PAKSA SETTINGAN DI SINI ---
# Kita hapus file .env bawaan (kalau ada) supaya tidak mengganggu
RUN rm -f .env

# Kita tanam alamat database secara paksa
ENV DB_HOST=db
ENV DB_USER=postgres
ENV DB_PASSWORD=password
ENV DB_NAME=book-store
ENV DB_PORT=5432
ENV SSL_MODE=disable
# -------------------------------------------------

# Rapikan dependency
RUN go mod tidy
RUN go mod download

# Build aplikasi
RUN CGO_ENABLED=0 GOOS=linux go build -o main ./cmd/app

# Jalankan aplikasi
EXPOSE 8081
CMD ["./main"]