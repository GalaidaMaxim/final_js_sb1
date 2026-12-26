import sqlite3

db = sqlite3.connect("./database",  check_same_thread=False)

def getRegions():
    cursor = db.cursor()
    cursor.execute("SELECT * FROM regions")
    data = cursor.fetchall()
    return data