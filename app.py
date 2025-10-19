from flask import Flask, render_template, request
import random

app = Flask(__name__)

# List of random Diwali quotes
# List of random Diwali quotes
quotes = [
    "Light a lamp of love, blast a chain of sorrow, shoot a rocket of prosperity.",
    "May the festival of lights brighten your life and bring happiness to your heart.",
    "Let this Diwali burn all your bad times and enter you in good times.",
    "May this Diwali fill our lives with new hopes for the future and new dreams for tomorrow.",
    "Wishing you a festival of joy and endless celebration!",
    "Diwali is the time to open your heart and mind to happiness and positivity.",
    "Sparkle and shine like the Diwali lights, let joy and love always surround you.",
    "This Diwali, may you be blessed with success, happiness, and peace.",
    "Let’s celebrate the festival of lights with laughter, sweets, and endless memories.",
    "Diwali is not just about lights, it’s about lighting up hearts and spreading love.",
    "May the divine lights of Diwali bring peace, prosperity, and happiness to you and your family.",
    "Wishing you a Diwali full of joy, laughter, and endless sweets!",
    "Celebrate this Diwali with a heart full of hope and a mind full of dreams.",
    "May your Diwali be bright, your New Year prosperous, and your life joyful.",
    "Diwali reminds us that no darkness can overpower the light of hope and happiness."
]


@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        name = request.form['name']
        quote = random.choice(quotes)
        return render_template('wish.html', name=name, quote=quote)
    return render_template('index.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
