from flask import *
from user_schema import User
from dictionaries import user_dict



def login():
    data = request.get_json()
    requiredFields = ["username", "password"]

    if not all(field in data and data[field] for field in requiredFields):
        return jsonify({"error": "Missing required fields"}), 400

    user = User.objects(username=data["username"]).first()
    

    if  user and user.password == data["password"]:
        return jsonify({
            "success": True,
            "message": "Login successful",
            "data": user_dict(user)
        }), 200
    else:
        return jsonify({
            "success": False,
            "message": "Invalid username or password"
        }), 401
      
    