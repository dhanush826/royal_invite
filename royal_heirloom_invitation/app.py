from flask import Flask, render_template
app = Flask(__name__)
INVITATION = {
    "partner_one": "Sneha", "partner_two": "Dhanush",
    "event_type": "Engagement Ceremony",
    "date_iso": "2027-03-11T10:00:00", "date_display": "11 March 2027",
    "day": "Thursday", "time": "10:00 AM – 2:00 PM",
    "venue": "SLM Party Hall", "address": "SLM Party Hall, Bengaluru",
    "map_url": "https://www.google.com/maps/search/?api=1&query=SLM+Party+Hall+Bengaluru",
    "message": "With the blessings of our families, we invite you to witness the beginning of our forever."
}
@app.route("/")
def home():
    return render_template("index.html", invite=INVITATION)
if __name__ == "__main__":
    app.run(debug=True)
