from flask import Flask, render_template, request, jsonify
import time

app = Flask(__name__)

@app.route('/')
def dashboard():
    return render_template('dashboard.html', page='dashboard')

@app.route('/create')
def create():
    return render_template('create.html', page='create')

@app.route('/transform')
def transform():
    return render_template('transform.html', page='transform')

@app.route('/discovery')
def discovery():
    return render_template('placeholder.html', page='discovery', title="Smart Discovery")

@app.route('/personalization')
def personalization():
    return render_template('placeholder.html', page='personalization', title="Personalization Engine")

@app.route('/schedule')
def schedule():
    return render_template('placeholder.html', page='schedule', title="Content Planning")

@app.route('/analytics')
def analytics():
    return render_template('placeholder.html', page='analytics', title="Analytics")

# API Mock for AI generation
@app.route('/api/generate', methods=['POST'])
def generate_content():
    data = request.json
    prompt = data.get('prompt')
    content_type = data.get('type')
    time.sleep(1.5) # Simulate delay
    return jsonify({
        "result": f"""
        <h3>[AI Generated {content_type}]</h3>
        <p>Based on your prompt: <em>"{prompt}"</em></p>
        <p>Here is a draft content piece designed for high engagement.</p>
        <ul>
            <li>Focus on clarity</li>
            <li>Strong call to action</li>
            <li>Optimized for the platform</li>
        </ul>
        """
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
