"""Preview the public site locally without serving the whole working tree."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {"index.html", "favicon.svg", "robots.txt", "sitemap.xml"}
FOLDERS = {"assets", "images", "fonts", "audio", "en", "projects", "bg"}


class Preview(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".avif": "image/avif"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        path = Path(self.translate_path(self.path))
        file = path / "index.html" if path.is_dir() else path
        resolved = file.resolve()
        if resolved.is_relative_to(ROOT) and resolved.is_file():
            relative = resolved.relative_to(ROOT)
            if relative.as_posix() in FILES or relative.parts[0] in FOLDERS:
                return super().send_head()
        self.send_error(404)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8000), Preview) as server:
        print("http://127.0.0.1:8000/", flush=True)
        server.serve_forever()
