#!/usr/bin/env python3
import sqlite3
import sys
from pathlib import Path
from tabulate import tabulate

TABLES = [
    "user",
    "store",
    "file",
    "user_file",
    "store_file",
    "gem_advert",
    "jewellery_advert",
    "gem_advert_file",
    "jewellery_advert_file",
]   # tables to show
LIMIT = 20           # rows per table

def find_first_sqlite_file(directory: Path):
    files = sorted(directory.glob("*.sqlite"))
    if not files:
        print(f"No .sqlite files found in {directory}")
        sys.exit(1)
    return files[0]

def show_table(conn, table):
    cursor = conn.cursor()
    try:
        cursor.execute(f"SELECT * FROM {table} LIMIT {LIMIT}")
        rows = cursor.fetchall()
        col_names = [desc[0] for desc in cursor.description]

        print(f"\n=== {table.upper()} (showing up to {LIMIT} rows) ===")
        print(tabulate(rows, headers=col_names, tablefmt="grid"))
    except sqlite3.Error as e:
        print(f"Error reading table '{table}': {e}")

def main():
    dir_arg = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
    db_file = find_first_sqlite_file(dir_arg)
    print(f"Using DB: {db_file}")

    conn = sqlite3.connect(db_file)
    for table in TABLES:
        show_table(conn, table)
    conn.close()

if __name__ == "__main__":
    main()