from mongoengine import *
from flask import *
from flask_cors import CORS
from User import *
from login import login
from Posts import *

connect(
        db='DailyTales',
        host="mongodb+srv://ezecharity194:y9nNirGh7XpKhxzZ@cluster0.rl6rbdg.mongodb.net/DailyTale?retryWrites=true&w=majority"
    )


app = Flask(__name__, template_folder="templates", static_folder="static")
CORS(app)

@app.route('/')
def home(): 
    return redirect({"success":True, "message": "hiiiiiii"})

@app.route('/api/blog/register/user', methods = ['POST'])
def register_user():
    return registerUser()
    
@app.route('/api/blog/userLogin', methods=['POST'])
def loggedIn():
    return login()

@app.route('/api/blog/create_post/<username>', methods=['POST'])
def createPost(username):
    return create_post(username)


@app.route("/api/blog/posts", methods=["GET"])
def getAllPosts():
    return get_all_posts()

@app.route("/api/posts/<post_id>", methods=["GET"])
def getPost(post_id):
    return get_post(post_id)

@app.route('/api/blog/update_post/<post_id>', methods=['PUT'])
def updatePost(post_id):
    return update_post(post_id)

@app.route('/api/blog/delete_post/<post_id>', methods=['DELETE'])
def deletePost(post_id):
    return delete_post(post_id)


@app.route("/api/blog/search", methods=["GET"])
def searchPosts():
    return search_posts()

    
if __name__ == "__main__":
    app.run(debug=True, use_reloader=True)
  