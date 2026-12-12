import os

LINE = "Restart now to finish this update — it takes about two minutes, closes this app, and changes nothing else."

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(LINE + "\n")
