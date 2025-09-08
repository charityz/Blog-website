from mongoengine import *
from datetime import datetime
from user_schema import User

class Post(Document):
    meta = {'collection':'Posts'}
    user = ReferenceField(User, required=True)
    title = StringField(required=True)
    content = StringField(required=True)
    image_url = StringField(required=True) 
    created_at = DateTimeField(default=datetime.now)
    updated_at = DateTimeField(default=datetime.now)
