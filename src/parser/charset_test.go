package parser

import (
	"bytes"
	"testing"
)

// The feed's own <?xml encoding> wins over the charset from HTTP's Content-Type.
func TestFeedCharsetOverHTTP(t *testing.T) {
	body := []byte("<?xml version=\"1.0\" encoding=\"iso-8859-1\"?><rss><channel><title>caf\xe9</title></channel></rss>")
	feed, err := ParseWithEncoding(bytes.NewReader(body), "utf-8")
	if err != nil {
		t.Fatal(err)
	}
	if feed.Title != "café" {
		t.Fatalf("title = %q, want café", feed.Title)
	}
}
