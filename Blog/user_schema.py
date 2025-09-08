from mongoengine import *
from dictionaries import user_dict
from datetime import datetime


class User(Document):
    meta = {'collection':'Users'}
    name = StringField(required = True)
    username = StringField(required = True)
    email = EmailField(required = True)
    password = StringField(required = True)
    phone_number = StringField(required = True)
    posts = ListField()
    address = StringField(required = True)
    date_of_birth = DateField(required = True)
    age = IntField()
    created_at = DateTimeField(default=datetime.now)
    
    def to_dict(self):
        return user_dict(self)
    