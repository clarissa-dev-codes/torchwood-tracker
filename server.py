import os
import requests
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, '.env'))

app = Flask(__name__, static_folder='static')
CORS(app)

NASA_API_KEY = os.environ.get('NASA_API_KEY')
print('--- TORCHWOOD SERVER STARTUP ---')
print('Looking for .env at:', os.path.join(BASE_DIR, '.env'))
print('NASA_API_KEY loaded:', bool(NASA_API_KEY))

@app.route('/')
def index():
    return send_from_directory('static', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('static', path)

@app.route('/api/scan')
def scan_orbit():
    if not NASA_API_KEY:
        print('ERROR: NASA_API_KEY is missing! Check .env file name and location.')
        return jsonify({'error': 'Server missing NASA_API_KEY configuration'}), 500

    target_date = request.args.get('date')
    if not target_date:
        return jsonify({'error': 'Missing date parameter'}), 400

    nasa_url = 'https://' + '.'.join(['api', 'nasa', 'gov']) + '/neo/rest/v1/feed'
    params = {
        'start_date': target_date,
        'end_date': target_date,
        'api_key': NASA_API_KEY
    }

    try:
        response = requests.get(nasa_url, params=params, timeout=10)
        if not response.ok:
            print('NASA API REJECTED:', response.status_code, response.text)
            return jsonify({'error': response.text}), response.status_code
        return jsonify(response.json())
    except Exception as err:
        print('PYTHON REQUEST EXCEPTION:', repr(err))
        return jsonify({'error': str(err)}), 502

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
