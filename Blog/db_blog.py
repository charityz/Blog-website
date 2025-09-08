from mongoengine import *
def dbConnection():
    return connect(
        db='DailyTales Blogs',
        host="mongodb+srv://ezecharity194:y9nNirGh7XpKhxzZ@cluster0.rl6rbdg.mongodb.net/WearHive?retryWrites=true&w=majority"
    )