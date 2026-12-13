import os
from flask import Flask, send_from_directory
from flask_cors import CORS
from config import Config
from models import db
from routes import api_bp

def create_app(config_class=Config):
    """Application factory pattern"""
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    # Initialize extensions
    db.init_app(app)
    
    # Configure CORS with specific origins
    CORS(app, resources={
        r"/api/*": {
            "origins": app.config.get('CORS_ORIGINS', '*'),
            "methods": ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
            "supports_credentials": True
        }
    })
    
    # Register blueprints
    app.register_blueprint(api_bp, url_prefix='/api')
    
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
        return {'status': 'healthy', 'database': 'connected'}, 200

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
    
    # Create database tables & ensure new audit columns exist safely
    with app.app_context():
        db.create_all()
        _ensure_contact_audit_columns()
    
    return app

def _ensure_contact_audit_columns():
    """Add audit/delivery columns to existing contacts table without dropping data."""
    from sqlalchemy import inspect, text
    inspector = inspect(db.engine)
    if 'contacts' not in inspector.get_table_names():
        return
    existing = {col['name'] for col in inspector.get_columns('contacts')}
    migrations = [
        ("channel", "ALTER TABLE contacts ADD COLUMN channel VARCHAR(40) DEFAULT 'web_form'"),
        ("delivery_status", "ALTER TABLE contacts ADD COLUMN delivery_status VARCHAR(20) DEFAULT 'PENDING'"),
        ("provider_reference", "ALTER TABLE contacts ADD COLUMN provider_reference VARCHAR(160)"),
        ("error_reason", "ALTER TABLE contacts ADD COLUMN error_reason TEXT"),
        ("retry_count", "ALTER TABLE contacts ADD COLUMN retry_count INTEGER DEFAULT 0"),
        ("retry_history", "ALTER TABLE contacts ADD COLUMN retry_history TEXT DEFAULT '[]'"),
        ("ip_address", "ALTER TABLE contacts ADD COLUMN ip_address VARCHAR(64)"),
        ("user_agent", "ALTER TABLE contacts ADD COLUMN user_agent VARCHAR(255)"),
        ("updated_at", "ALTER TABLE contacts ADD COLUMN updated_at DATETIME"),
    ]
    for col_name, ddl in migrations:
        if col_name not in existing:
            db.session.execute(text(ddl))
    db.session.commit()

app = create_app()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
