from pathlib import Path
import zipfile


ROOT = Path(r"C:\Users\admin\Documents\New project")
ZIP_PATH = ROOT / "ai-portfolio-studio.zip"
EXCLUDED_DIRS = {".git", "node_modules", ".next", ".pytest_cache", "__pycache__", ".venv"}


def should_skip(path: Path) -> bool:
    return any(part in EXCLUDED_DIRS for part in path.parts)


with zipfile.ZipFile(ZIP_PATH, "w", zipfile.ZIP_DEFLATED) as archive:
    for path in ROOT.rglob("*"):
        if path == ZIP_PATH or should_skip(path.relative_to(ROOT)):
            continue
        if path.is_file():
            archive.write(path, path.relative_to(ROOT))
