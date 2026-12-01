import urllib.request
import json
import ssl
import xml.etree.ElementTree as ET

ctx = ssl.create_default_context()
HOST = "www.90stvmemories.com"
KEY = "90stvmemories2026indexnowkey8f4c1a"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"

def submit_all_from_sitemap():
    sitemap_url = f"https://{HOST}/sitemap.xml"
    req = urllib.request.Request(sitemap_url, headers={"User-Agent": "Mozilla/5.0"})
    xml_data = urllib.request.urlopen(req, context=ctx, timeout=15).read().decode("utf-8")
    root = ET.fromstring(xml_data)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = [loc.text for loc in root.findall(".//s:loc", ns) if loc.text]
    print(f"Submitting {len(urls)} URLs to IndexNow (Bing/Yandex/ChatGPT)...")

    payload = json.dumps({
        "host": HOST,
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls
    }).encode("utf-8")

    post_req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "Mozilla/5.0"},
        method="POST"
    )
    try:
        with urllib.request.urlopen(post_req, context=ctx, timeout=15) as resp:
            print(f"IndexNow Response: HTTP {resp.status}")
    except Exception as e:
        print(f"IndexNow Error: {e}")

if __name__ == "__main__":
    submit_all_from_sitemap()
