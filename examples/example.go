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

	client := &http.Client{Timeout: 15 * time.Second}

	// 1. Valuate target domain / subdomain / SIM with AI insight
	body, _ := json.Marshal(map[string]any{
		"target": "taichinh.vn",
		"use_ai": true,
	})
	req, _ := http.NewRequest(http.MethodPost, "https://dinhgia.xyz/api/valuate", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("X-API-Key", apiKey)

	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	raw, _ := io.ReadAll(resp.Body)
	fmt.Printf("Status: %d | Limit: %s | Remaining: %s | Bucket: %s\n%s\n",
		resp.StatusCode,
		resp.Header.Get("X-RateLimit-Limit"),
		resp.Header.Get("X-RateLimit-Remaining"),
		resp.Header.Get("X-Quota-Bucket"),
		string(raw),
	)

	// 2. Quick technical WHOIS/DNS/12-TLD inspection
	inspReq, _ := http.NewRequest(http.MethodGet, "https://dinhgia.xyz/api/inspect-domain?domain=taichinh.vn", nil)
	inspReq.Header.Set("X-API-Key", apiKey)
	if inspResp, err := client.Do(inspReq); err == nil {
		defer inspResp.Body.Close()
		fmt.Printf("Inspect Status: %d\n", inspResp.StatusCode)
	}
}
