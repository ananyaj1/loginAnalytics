from flask import Flask, request, jsonify, render_template
from mixpanel import Mixpanel
import sqlite3
import hashlib

app = Flask(__name__)
mp = Mixpanel("cf42f0b99a1f9efec4f2de7a1cd91597")

def get_db():
    conn = sqlite3.connect("users.db")
    conn.execute(
        """CREATE TABLE IF NOT EXISTS users (
               id INTEGER PRIMARY KEY AUTOINCREMENT,
               email TEXT UNIQUE,
               password TEXT
           )"""
    )
    return conn

@app.route("/login")
def login_page():
    return render_template("login.html")

@app.route("/signup")
def signup_page():
    return render_template("signup.html")

@app.route("/createUser", methods=["POST"])
def create_user():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")
    name = data.get("name")

    if not email or not password:
        return jsonify({"error": "email and password required"}), 400

    # hash password before storing
    hashed_pw = hashlib.sha256(password.encode()).hexdigest()

    conn = get_db()
    try:
        conn.execute("INSERT INTO users (email, password) VALUES (?, ?)", (email, hashed_pw))
        conn.commit()
    except sqlite3.IntegrityError:
        return jsonify({"error": "user already exists"}), 400

    # create Mixpanel profile
    mp.people_set(email, {"$email": email, "$name": name})
    mp.track(email, "User Signed Up")

    return jsonify({"message": f"user {email} created"}), 201

@app.route("/loginUser", methods=["POST"])
def login_user():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    # check if email & password were given else throw error
    if not email or not password:
        return jsonify({"error": "email and password required"}), 400
    # hash password
    hashed_pw = hashlib.sha256(password.encode()).hexdigest()  
    # save to db
    conn = get_db()
    cur = conn.execute(
        "SELECT * FROM users WHERE email=? AND password=?", (email, hashed_pw)
    )
    user = cur.fetchone()
    # track login event
    if user:
        mp.track(email, "User Logged In", {"ip": request.remote_addr})
        return jsonify({"message": f"Welcome back, {email}!"}), 200
    else:
        return jsonify({"error": "invalid credentials"}), 401

