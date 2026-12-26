from flask import Flask, render_template, url_for, send_from_directory, jsonify
from dbActions import getRegions

app = Flask(__name__)

@app.route("/")
def main():
    return render_template("main.html")

@app.route("/tours")
def tours():
    return render_template("/tours.html")

@app.route("/countryes")
def countryes():
    return render_template("/countryes.html")
    

@app.route("/images/<path:filename>")
def images(filename):
    return send_from_directory("images", filename)

@app.route("/regions")
def regions():
    return jsonify(getRegions())



if __name__ == "__main__":
    app.run(debug=True)