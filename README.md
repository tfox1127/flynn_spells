# Flynn Spells

A basic Flask web application.

## Project Structure

```
flynn_spells/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── static/            # Static files
│   ├── css/          # CSS stylesheets
│   │   └── style.css
│   ├── js/           # JavaScript files
│   │   └── main.js
│   └── images/       # Image files
├── templates/         # HTML templates
│   ├── base.html     # Base template
│   ├── index.html    # Home page
│   └── 404.html      # 404 error page
└── README.md         # This file
```

## Setup Instructions

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd flynn_spells
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

### Running the Application

1. Make sure your virtual environment is activated

2. Run the Flask app:
```bash
python app.py
```

3. Open your browser and navigate to:
   - Home page: `http://localhost:5000`
   - Health check API: `http://localhost:5000/api/health`

The application will run in debug mode by default, which means:
- The server will automatically reload when you make code changes
- Detailed error messages will be displayed in the browser

## Configuration

The application uses default configuration settings in `app.py`. For production deployment:

1. Change the `SECRET_KEY` to a secure random value
2. Set `DEBUG = False`
3. Configure appropriate environment variables

## Development

### Adding New Routes

Add new routes in `app.py`:

```python
@app.route('/your-route')
def your_function():
    return render_template('your_template.html')
```

### Adding New Templates

Create new HTML templates in the `templates/` directory. Extend the base template:

```html
{% extends "base.html" %}

{% block content %}
<!-- Your content here -->
{% endblock %}
```

### Adding Static Files

- CSS files go in `static/css/`
- JavaScript files go in `static/js/`
- Images go in `static/images/`

## API Endpoints

- `GET /` - Home page
- `GET /api/health` - Health check endpoint

## License

This project is open source and available under the MIT License.
