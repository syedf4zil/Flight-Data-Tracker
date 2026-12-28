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
        response = requests.get(OPENSKY_URL, timeout=15)

        print("API STATUS:", response.status_code)

        if response.status_code != 200:
            return jsonify({
                "error": "OpenSky API error",
                "status": response.status_code
            }), 500

        data = response.json()

        states = data.get("states", []) or []

        flights = []

        for aircraft in states:
            flights.append({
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
            "count": len(flights),
            "flights": flights
        })

    except Exception as e:
        print("ERROR:", e)

        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)