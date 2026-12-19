from flask import Flask, render_template, url_for, send_from_directory

app = Flask(__name__)

@app.route("/")
def main():
    return render_template("main.html")

@app.route("/tours")
def tours():
    return render_template("tours.html")

@app.route("/images/<path:filename>")
def images(filename):
    return send_from_directory("images", filename)




if __name__ == "__main__":
    app.run(debug=True)