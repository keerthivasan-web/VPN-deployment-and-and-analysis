from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt
from typing import List
import random
from fastapi.middleware.cors import CORSMiddleware

import models, schemas
import device_monitor
from database import SessionLocal, engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart VPN Deployment and Security Analysis Platform API")

# --- CORS ---
origins = [
    "http://localhost:5173", # Vite default
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:3000",
    "https://your-frontend-url.vercel.app", # Placeholder for deployed frontend URL
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- AUTH SETUP ---
SECRET_KEY = "super_secret_cyber_security_key_replace_in_prod"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# --- DEPENDENCIES ---
async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        token_data = schemas.TokenData(email=email)
    except JWTError:
        raise credentials_exception
    user = db.query(models.User).filter(models.User.email == token_data.email).first()
    if user is None:
        raise credentials_exception
    return user

async def get_current_active_user(current_user: models.User = Depends(get_current_user)):
    if not current_user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    return current_user


# --- STARTUP EVENT ---
@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    # Create default admin if not exists
    admin = db.query(models.User).filter(models.User.email == "admin@smartvpn.com").first()
    if not admin:
        new_admin = models.User(
            email="admin@smartvpn.com",
            full_name="System Administrator",
            hashed_password=get_password_hash("admin123"),
            role="Admin"
        )
        db.add(new_admin)
        db.commit()
    
    # Pre-populate some alerts if none exist
    if db.query(models.SecurityAlert).count() == 0:
        db.add(models.SecurityAlert(alert_type="Brute Force Login", severity="critical", source_ip="192.168.1.55", recommended_action="Block IP", status="open"))
        db.add(models.SecurityAlert(alert_type="Unusual Traffic Spike", severity="medium", source_ip="10.0.0.4", recommended_action="Investigate", status="open"))
        db.commit()

    db.close()


# --- ROUTES ---

@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user.last_login = datetime.utcnow()
    db.commit()
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/register", response_model=schemas.User)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = get_password_hash(user.password)
    new_user = models.User(email=user.email, full_name=user.full_name, role=user.role, hashed_password=hashed_password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.get("/users/me", response_model=schemas.User)
async def read_users_me(current_user: models.User = Depends(get_current_active_user)):
    return current_user

@app.get("/users", response_model=List[schemas.User])
def get_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    users = db.query(models.User).offset(skip).limit(limit).all()
    return users

@app.post("/vpn/deploy", response_model=schemas.VpnServer)
def deploy_vpn(server: schemas.VpnServerCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    new_server = models.VpnServer(**server.dict(), status="active", health="healthy")
    db.add(new_server)
    db.commit()
    db.refresh(new_server)
    return new_server

@app.get("/vpn/servers", response_model=List[schemas.VpnServer])
def get_vpn_servers(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    return db.query(models.VpnServer).all()

@app.get("/connections", response_model=List[schemas.Connection])
def get_connections(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    try:
        # Fetch REAL hardware connections dynamically from Windows
        real_devices = device_monitor.get_all_real_connections()
        
        # We'll also merge in any persistently stored connections from the DB
        db_connections = db.query(models.Connection).all()
        
        connections_list = []
        
        # Format real dynamic connections into the Pydantic schema shape
        for idx, dev in enumerate(real_devices):
            connections_list.append(schemas.Connection(
                id=1000 + idx, # Virtual ID for dynamic ones
                user_id=current_user.id,
                device_name=dev["name"],
                ip_address=dev["ip"],
                location="Local Host",
                bandwidth_usage=random.uniform(5, 50) if dev["status"] == "Active" else 0.0,
                connection_time=datetime.utcnow(),
                connection_type=dev["type"],
                status=dev["status"]
            ))
            
        # Add the DB stored ones (e.g. established VPN tunnels)
        connections_list.extend(db_connections)
        
        return connections_list
    except Exception as e:
        print(f"Error fetching connections: {e}")
        # Fallback to database only
        return db.query(models.Connection).all()

@app.get("/dashboard/stats", response_model=schemas.DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    return schemas.DashboardStats(
        active_users=142,
        total_connections=db.query(models.Connection).count() or 142,
        failed_logins=12,
        suspicious_alerts=db.query(models.SecurityAlert).filter(models.SecurityAlert.status == "open").count(),
        cpu_usage=random.uniform(20.0, 85.0),
        encryption_protocol="AES-256-GCM"
    )

@app.get("/alerts", response_model=List[schemas.SecurityAlert])
def get_alerts(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_user)):
    # Return persistent alerts from the database
    return db.query(models.SecurityAlert).all()
