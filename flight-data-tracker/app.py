
from flask import Flask, render_template, jsonify
import requests

app = Flask(__name__)

OPENSKY_URL = "https://opensky-network.org/api/states/all"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/flights")
def flights():
    try:
        response = requests.get(
            OPENSKY_URL,
            timeout=(10, 60)
        )

        print("API STATUS:", response.status_code)

        response.raise_for_status()

        data = response.json()
        states = data.get("states") or []

        flight_list = []

        for aircraft in states:
            flight_list.append({
                "icao24": aircraft[0],
                "callsign": (aircraft[1] or "").strip(),
                "country": aircraft[2],
                "longitude": aircraft[5],
                "latitude": aircraft[6],
                "altitude": aircraft[7],
                "on_ground": aircraft[8],
                "velocity": aircraft[9],
                "heading": aircraft[10]
            })

        return jsonify({
            "count": len(flight_list),
            "flights": flight_list
        })

    except requests.exceptions.Timeout:
        return jsonify({
            "error": "OpenSky API request timed out. Please try again."
        }), 504

    except requests.exceptions.RequestException as e:
        print("API REQUEST ERROR:", e)

        return jsonify({
            "error": "Unable to connect to OpenSky API."
        }), 502

    except Exception as e:
        print("SERVER ERROR:", e)

        return jsonify({
            "error": "An unexpected server error occurred."
        }), 500


if __name__ == "__main__":
    app.run(debug=False)
