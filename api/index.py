"""Vercel's entry point: every /api/... request arrives here (see vercel.json) and server.py answers it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from server import Handler


class handler(Handler):  # Vercel looks for this exact name
    pass
