from pydantic import BaseModel
from typing import Optional, List
import datetime

class UserBase(BaseModel):
    email: str
    full_name: str
    role: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    last_login: Optional[datetime.datetime] = None

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: str | None = None

class VpnServerBase(BaseModel):
    location: str
    protocol: str
    encryption_type: str
    port: int
    auth_method: str

class VpnServerCreate(VpnServerBase):
    pass

class VpnServer(VpnServerBase):
    id: int
    status: str
    health: str

    class Config:
        orm_mode = True

class ConnectionBase(BaseModel):
    user_id: int
    device_name: str
    ip_address: str
    location: str
    connection_type: str = "VPN"

class ConnectionCreate(ConnectionBase):
    pass

class Connection(ConnectionBase):
    id: int
    connection_time: datetime.datetime
    bandwidth_usage: float
    status: str

    class Config:
        orm_mode = True

class DashboardStats(BaseModel):
    active_users: int
    total_connections: int
    failed_logins: int
    suspicious_alerts: int
    cpu_usage: float
    encryption_protocol: str

class SecurityAlertBase(BaseModel):
    alert_type: str
    severity: str
    source_ip: str
    recommended_action: str

class SecurityAlert(SecurityAlertBase):
    id: int
    timestamp: datetime.datetime
    status: str

    class Config:
        orm_mode = True
