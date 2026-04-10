from pathlib import Path
import shutil


source = Path(r"C:\Users\admin\Downloads\WhatsApp Image 2026-04-10 at 02.36.02.jpeg")
destination = Path(r"C:\Users\admin\Documents\New project\frontend\public\images\ashish-hero.jpeg")

destination.parent.mkdir(parents=True, exist_ok=True)
shutil.copyfile(source, destination)
