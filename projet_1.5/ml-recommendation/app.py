from flask import Flask, jsonify
app = Flask(__name__)

@app.route('/recommend/<user_id>')
def recommend(user_id):
    return jsonify({'user': user_id, 'recommended_posts': []})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
