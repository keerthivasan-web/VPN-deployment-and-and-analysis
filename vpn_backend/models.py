from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime
from sqlalchemy.orm import relationship
import datetime

from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="Analyst") # Admin or Analyst
    is_active = Column(Boolean, default=True)
    last_login = Column(DateTime, nullable=True)

class VpnServer(Base):
    __tablename__ = "vpn_servers"

    id = Column(Integer, primary_key=True, index=True)
    location = Column(String, index=True)
    protocol = Column(String) # OpenVPN / WireGuard / IPSec
    encryption_type = Column(String) # AES-256 / ChaCha20
    port = Column(Integer)
    auth_method = Column(String)
    status = Column(String, default="inactive")
    health = Column(String, default="unknown")

class Connection(Base):
    __tablename__ = "connections"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    device_name = Column(String)
    ip_address = Column(String)
    connection_time = Column(DateTime, default=datetime.datetime.utcnow)
    location = Column(String)
    bandwidth_usage = Column(Float, default=0.0) # in MB
    status = Column(String, default="connected")
    connection_type = Column(String, default="VPN") # VPN, USB, Bluetooth, WiFi

    user = relationship("User")

class TrafficData(Base):
    __tablename__ = "traffic_data"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    upload_speed = Column(Float) # Mbps
    download_speed = Column(Float) # Mbps
    encrypted_traffic = Column(Float) # percentage
    unencrypted_traffic = Column(Float) # percentage
    protocol = Column(String)

class SecurityAlert(Base):
    __tablename__ = "security_alerts"

    id = Column(Integer, primary_key=True, index=True)
    alert_type = Column(String)
    severity = Column(String) # low, medium, critical
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    source_ip = Column(String)
    recommended_action = Column(String)
    status = Column(String, default="open") # open, investigated, blocked

class SystemLog(Base):
    __tablename__ = "system_logs"

    id = Column(Integer, primary_key=True, index=True)
    log_type = Column(String) # connection, login, security, error
    message = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
