import requests

BASE_URL = 'http://127.0.0.1:8000'
login_data = {
    "username": "admin@smartvpn.com",
    "password": "admin123"
}
# Login
resp = requests.post(f"{BASE_URL}/login", json=login_data)
print('Login response status:', resp.status_code)
print('Login response body:', resp.text)
if resp.status_code == 200:
    token = resp.json().get('access_token')
    headers = {'Authorization': f'Bearer {token}'}
    alerts_resp = requests.get(f"{BASE_URL}/alerts", headers=headers)
    print('Alerts response status:', alerts_resp.status_code)
    print('Alerts response body:', alerts_resp.text)
else:
    print('Login failed')
