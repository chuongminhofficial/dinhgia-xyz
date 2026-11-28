package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

func main() {
	apiKey := os.Getenv("DINHGIA_API_KEY")
	if apiKey == "" {
		apiKey = "mvk_live_YOUR_API_KEY"
	}

	body, _ := json.Marshal(map[string]any{
		"target": "taichinh.vn",
		"use_ai": true,
	})

	req, _ := http.NewRequest(http.MethodPost, "https://dinhgia.xyz/api/valuate", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-API-Key", apiKey)

	client := &http.Client{Timeout: 15 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	raw, _ := io.ReadAll(resp.Body)
	fmt.Printf("Status: %d | Remaining: %s\n%s\n", resp.StatusCode, resp.Header.Get("X-RateLimit-Remaining"), string(raw))
}
