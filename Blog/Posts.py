from flask import *
import random
from user_schema import User
from Post_schema import Post
from datetime import datetime
from bson import *


def create_post(username):
    data = request.get_json()
    required_fields = ['title', 'content',]

    if not all(field in data and data[field] for field in required_fields):
        return jsonify({"success": False, "message": "Title, content and image are required"}), 400

    user = User.objects(username=username).first()
    if not user:
        return jsonify({"success": False, "message": "User not found"}), 404
    
    image_url = data.get("image_url", " " ).strip()
    if not image_url:
        # randNum= random.randint(1000,9999)
        image_url = f"https://picsum.photos/200/300"
        
        
    post = Post(
        title=data['title'],
        content=data['content'],
        image_url=image_url,
        user=user
    )
    post.save()
    
    user.posts.append(post)
    user.save()

    return jsonify({
        "success": True,
        "message": "Post created successfully",
        "post": {
            "id": str(post.id),
            "image_url": post.image_url,
            "title": post.title,
            "content": post.content,
            "created_at": str(post.created_at)
        }
    }), 201


def get_all_posts():
    try:
        posts = Post.objects()
        post_list = []
        for post in posts:
            
            user = post.user
            
            if(not user):
                return jsonify({"success": False, "message": "User not found"}), 404
            
            name = user.name
            email = user.email
                
            post_list.append({
                "id": str(post.id),
                "image_url": post.image_url,
                "title": post.title,
                "content": post.content,
                "author_name": name,
                "author_email": email,
                "author_id": str(user.id),
                
                
                # "author_id": str(post.author_id), 
                "date": post.created_at
            })
        return jsonify({"success": True, "posts": post_list}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500


def get_post(post_id):
    post = Post.objects(id=ObjectId(post_id)).first()
    if not post:
        return jsonify({"success": False, "message": "Post not found"}), 404

    return jsonify({
        "success": True,
        "message": "Post found",
        "post": {
            "id": str(post.id),
            "title": post.title,
            "content": post.content,
            "author_name": post.user.name,
            "author_email": post.user.email,
            "author_id": str(post.user.id),
            "created_at": str(post.created_at)
        }
    }), 200




def update_post(post_id):
    data = request.get_json()
    user_id = data.get("user_id")

    if not user_id:
        return jsonify({"success": False, "message": "User ID is required"}), 400

    post = Post.objects(id=post_id).first()
    if not post:
        return jsonify({"success": False, "message": "Post not found"}), 404

    if str(post.user.id) != str(user_id):
        return jsonify({"success": False, "message": "Unauthorized: You can only update your own posts"}), 403

    post.title = data.get('title', post.title)
    post.content = data.get('content', post.content)
    post.updated_at = datetime.now()
    post.save()

    return jsonify({
        "success": True,
        "message": "Post updated successfully",
        "post": {
            "id": str(post.id),
            "title": post.title,
            "content": post.content,
            "updated_at": str(post.updated_at)
        }
    }), 200


def delete_post(post_id):
    data = request.get_json()
    user_id = data.get("user_id")

    if not user_id:
        return jsonify({"success": False, "message": "User ID is required"}), 400

    post = Post.objects(id=post_id).first()
    if not post:
        return jsonify({"success": False, "message": "Post not found"}), 404

    if str(post.user.id) != str(user_id):
        return jsonify({"success": False, "message": "Unauthorized: You can only delete your own posts"}), 403

    user = post.user
    if user and post in user.posts:
        user.posts.remove(post)
        user.save()

    post.delete()
    return jsonify({"success": True, "message": "Post deleted successfully"}), 200



def search_posts():
    query = request.args.get("q", "").strip().lower()

    if not query:
        return jsonify({"success": False, "message": "No search query provided"}), 400

    matching_posts = []
    for post in Post.objects():
        author = post.user
        if (
            query in post.title.lower() or
            query in post.content.lower() or
            (author and query in author.name.lower())
        ):
            matching_posts.append({
                "id": str(post.id),
                "title": post.title,
                "content": post.content,
                "author_name": author.name,
                "author_email": author.email,
                "date": str(post.created_at)
            })
    if len(matching_posts) == 0:
        return jsonify({"success": False, "message": f"No Search result for {query}", "posts": matching_posts}), 404
    
    return jsonify({"success": True, "message": f"Search result for {query}", "posts": matching_posts}), 200

