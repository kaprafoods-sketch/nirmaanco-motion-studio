#!/usr/bin/env python3
"""Deploy the Nirmaanco Motion Studio static build to Vercel via the
custom.vercel REST connector (api.vercel.com, bearer token via surrogate).

Flow (same as the Vercel CLI):
  1. Upload each binary file with POST /v2/files (raw bytes, x-vercel-digest: sha1).
     Vercel dedupes by sha, so re-runs only upload changed files.
  2. Create the deployment with POST /v13/deployments, referencing uploaded
     files by sha and inlining text files as utf-8 data.
  3. Poll the deployment until READY (or an error state) and print the URL.

Usage:
  python3 deploy.py            # full deploy of .space-build
  python3 deploy.py --test     # upload one tiny file only, to verify the endpoint
"""
import hashlib
import json
import os
import sys
import time
import urllib.request
import urllib.error

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEAM_ID = "team_L4u5nwoE3gs58KXYd2Rt6SQY"
PROJECT = "nirmaanco-motion-studio"
BINARY_EXTS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".woff", ".woff2",
                ".pdf", ".mp4", ".ico", ".avif"}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused, verify the endpoint")


def call(method, path, body=None, headers=None, content_type=None):
    url = "https://api.vercel.com" + path
    data = None
    if body is not None:
        data = body if isinstance(body, bytes) else json.dumps(body).encode("utf-8")
    req = urllib.request.Request(url, data=data, method=method)
    if content_type:
        req.add_header("Content-Type", content_type)
    elif data is not None:
        req.add_header("Content-Type", "application/json")
    for k, v in (headers or {}).items():
        req.add_header(k, v)
    add_surrogate_to_request(req, "custom.vercel", allowed_hosts=["api.vercel.com"])
    opener = urllib.request.build_opener(NoRedirect())
    try:
        with opener.open(req, timeout=120) as resp:
            return read_json_response(resp)
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:2000]
        print(f"HTTP {e.code} on {method} {path}\n{detail}", file=sys.stderr)
        raise


EXCLUDE_DIRS = {".git", "supabase", "deploy"}


def collect_files():
    out = []
    for root, dirs, fns in os.walk(SITE):
        dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
        for fn in sorted(fns):
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, SITE)
            out.append((rel, full))
    return out


def upload_binary(rel, full, raw, sha):
    print(f"upload {rel} ({len(raw)} bytes)", flush=True)
    resp = call(
        "POST", f"/v2/files?teamId={TEAM_ID}",
        body=raw, content_type="application/octet-stream",
        headers={"x-vercel-digest": sha, "Content-Length": str(len(raw))},
    )
    got = resp.get("sha")
    if got is not None and got != sha:
        raise RuntimeError(f"upload sha mismatch for {rel}: got {got}, want {sha}")
    # /v2/files returns {} on success; the 200 itself is the confirmation.
    return {"file": rel, "sha": sha, "size": len(raw)}


def main():
    test_only = "--test" in sys.argv
    files = collect_files()
    if test_only:
        files = [f for f in files if f[0] == "manifest.json"]
    entries = []
    for rel, full in files:
        raw = open(full, "rb").read()
        ext = os.path.splitext(rel)[1].lower()
        if ext in BINARY_EXTS:
            sha = hashlib.sha1(raw).hexdigest()
            entries.append(upload_binary(rel, full, raw, sha))
        else:
            entries.append({"file": rel, "data": raw.decode("utf-8")})
    if test_only:
        print("TEST OK: file upload endpoint works:", json.dumps(entries))
        return
    print(f"creating deployment '{PROJECT}' with {len(entries)} files...", flush=True)
    dep = call("POST", f"/v13/deployments?teamId={TEAM_ID}&skipAutoDetectionConfirmation=1", body={
        "name": PROJECT,
        "target": "production",
        "files": entries,
    })
    dep_id = dep.get("id")
    url = dep.get("url")
    print("DEPLOYMENT CREATED:", json.dumps(dep, indent=2)[:3000], flush=True)
    if not dep_id:
        print("no deployment id returned; stopping", file=sys.stderr)
        sys.exit(1)
    print(f"polling status for {dep_id} ...", flush=True)
    for _ in range(60):
        time.sleep(10)
        cur = call("GET", f"/v13/deployments/{dep_id}?teamId={TEAM_ID}")
        state = cur.get("readyState")
        print(f"  state: {state}", flush=True)
        if state in ("READY", "ERROR", "CANCELED"):
            print(json.dumps(cur, indent=2)[:2000], flush=True)
            if state == "READY":
                print(f"\nLIVE: https://{url}")
            else:
                sys.exit(1)
            return
    print("timed out waiting for READY; check Vercel dashboard", file=sys.stderr)
    sys.exit(1)


if __name__ == "__main__":
    main()
