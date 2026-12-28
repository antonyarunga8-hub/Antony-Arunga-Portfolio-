import os
from flask import Flask, send_from_directory
from flask_cors import CORS
from config import Config
from models import db
from routes import api_bp, database_ok
from admin_routes import admin_bp
import content
import migrations
import security

def create_app(config_class=Config, run_migrations=True):
    """Application factory pattern"""
    app = Flask(__name__)
    app.json.sort_keys = False  # Stages, choices and form fields have a meaningful order.
    app.config.from_object(config_class)
    
    # Initialize extensions
    db.init_app(app)
    
    # Configure CORS with specific origins
    CORS(app, resources={
        r"/api/*": {
            "origins": app.config['CORS_ORIGINS'],
            "methods": ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
            "max_age": 600
        }
    })
    
    # Register blueprints
    app.register_blueprint(api_bp, url_prefix='/api')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    security.init_app(app)
    
    # Root & Health Endpoints
    @app.route('/')
    def index():
        return {
            'message': 'Portfolio Backend API — arungastudio',
            'version': '2.0',
            'status': 'running',
            'endpoints': {
                'projects': '/api/projects',
                'contact': '/api/contact',
                'health': '/health',
                'analytics': '/api/analytics/stats',
                'admin': '/admin'
            }
        }

    @app.route('/health')
    def health():
        if database_ok():
            return {'status': 'healthy', 'database': 'connected'}, 200
        return {'status': 'degraded', 'database': 'unavailable'}, 503

    @app.route('/admin')
    @app.route('/admin.html')
    def admin():
        frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend'))
        return send_from_directory(frontend_dir, 'admin.html')

    @app.route('/admin/audit-logs')
    @app.route('/admin-audit-logs.html')
    def admin_audit_logs():
        frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend'))
        return send_from_directory(frontend_dir, 'admin-audit-logs.html')
    
    @app.route('/admin/console')
    @app.route('/admin-console.html')
    def admin_console():
        frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend'))
        return send_from_directory(frontend_dir, 'admin-console.html')

    # Additive schema changes, then any content that ships with the site.
    if run_migrations:
        with app.app_context():
            migrations.upgrade()
            content.seed()
            content.import_legacy_projects()

    return app

if os.environ.get('PORTFOLIO_NO_AUTOSTART') != '1':  # tests and the migration CLI build their own
    app = create_app()

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=int(os.environ.get('PORT', '5000')),
            debug=os.environ.get('FLASK_DEBUG', '').lower() in ('1', 'true'))
