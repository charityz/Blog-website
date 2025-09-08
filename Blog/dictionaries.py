def user_dict(object): 
    return {
        "id":str(object.id),  
        "name": object.name,
        "email":object.email,
        "username":object.username,
        "password": object.password,
        "phone_number": object.phone_number,
        "address": object.address,
        "date_of_birth": object.date_of_birth,
        "age": object.age 
    }