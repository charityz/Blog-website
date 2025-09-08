from flask import *
from user_schema import User
from datetime import datetime, date
import re


def calculate_age(dob):
    today = date.today()
    return today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))

def registerUser():
    data = request.get_json()

    required_fields = ["fullName","username", "email", "password", "phone_number", "address", "date_of_birth"]
    
  
    if not all(field in data and data[field] for field in required_fields):
        return jsonify({"success": False, "message": "All fields are required"}), 400

    fullName = data["fullName"]
    username = data["username"]
    email = data["email"]
    password = data["password"]
    phone_number = data["phone_number"]
    address = data["address"]
    dob_str = data["date_of_birth"]

    if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        return jsonify({"success": False, "message": "Invalid email format"}), 400

    if not re.match(r"^\+?\d{10,15}$", phone_number):
        return jsonify({"success": False, "message": "Invalid phone number"}), 400

  
    try:
        dob = datetime.strptime(dob_str, "%Y-%m-%d").date()
    except ValueError:
        return jsonify({"success": False, "message": "Date of birth must be in YYYY-MM-DD format"}), 400

    age = calculate_age(dob)

    if User.objects(username=username).first() or User.objects(email=email).first():
        return jsonify({"success": False, "message": "Username or email already exists"}), 400

   
    user = User(
        name=fullName,
        email=email,
        username=username,
        password=password,
        phone_number=phone_number,
        address=address,
        date_of_birth= dob,
        age=age
    )
    user.save()

    return jsonify({
        "success": True,
        "message": "User registered successfully",
        "user": {
            "name": fullName,
            "email": email,
            "username": username,
            "age": age,
            "Password": password,
            "phone_number": phone_number,
            "address": address,
            "date_of_birth":dob
        }
    }), 201


      
        
