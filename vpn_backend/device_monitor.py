import subprocess
import re

from typing import List, Dict
import re
from typing import List, Dict

def get_wifi_status() -> List[Dict]:
    """Retrieve currently connected WiFi networks via netsh."""
    devices = []
    try:
        # Run netsh command to get WLAN interfaces
        result = subprocess.run(['netsh', 'wlan', 'show', 'interfaces'], capture_output=True, text=True, check=True)
        output = result.stdout
        
        # Check if connected
        if "State" in output and "connected" in output:
            ssid_match = re.search(r"SSID\s*:\s*(.*)", output)
            signal_match = re.search(r"Signal\s*:\s*(.*)", output)
            
            ssid = ssid_match.group(1).strip() if ssid_match else "Unknown WiFi"
            signal = signal_match.group(1).strip() if signal_match else "N/A"
            
            devices.append({
                "name": f"WiFi ({ssid})",
                "type": "WiFi",
                "status": "Active",
                "ip": signal, # Mapping signal strength to IP field for UI display purposes
                "duration": "Recently active"
            })
    except Exception as e:
        print(f"Error reading WiFi status: {e}")
    return devices

def get_bluetooth_devices() -> List[Dict]:
    """Retrieve connected Bluetooth devices via PowerShell."""
    devices = []
    try:
        # Get Present (connected) Bluetooth devices
        # Note: 'Present' doesn't strictly mean currently actively communicating, 
        # but it means the dongle/adapter sees it as paired and available/nearby.
        cmd = ["powershell", "-command", "Get-PnpDevice -Class Bluetooth -PresentOnly | Select-Object -Property FriendlyName, Status | ConvertTo-Json"]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        output = result.stdout.strip()
        
        if output:
            import json
            try:
                data = json.loads(output)
                # Handle both single object and list of objects from ConvertTo-Json
                if isinstance(data, dict):
                    data = [data]
                    
                for item in data:
                    name = item.get("FriendlyName")
                    status = item.get("Status")
                    # Filter out the adapter itself and generic enumerators
                    if name and not name.startswith("Intel(R) Wireless Bluetooth") and not name.startswith("Bluetooth LE Enumerator") and not name.startswith("Bluetooth Device"):
                        devices.append({
                            "name": name,
                            "type": "Bluetooth",
                            "status": "Active" if status == "OK" else "Paired",
                            "ip": "BT-MAC-Hidden", 
                            "duration": "Connected"
                        })
            except json.JSONDecodeError:
                pass

    except Exception as e:
        print(f"Error reading Bluetooth status: {e}")
    return devices

def get_usb_devices() -> List[Dict]:
    """Retrieve connected USB devices via PowerShell."""
    devices = []
    try:
        # Look for Present USB devices (Filtering out hubs and composite devices usually helps reduce noise)
        cmd = ["powershell", "-command", "Get-PnpDevice -PresentOnly | Where-Object { $_.InstanceId -match '^USB' -and $_.Class -notmatch 'USB' } | Select-Object -Property FriendlyName, Class | ConvertTo-Json"]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        output = result.stdout.strip()

        if output:
            import json
            try:
                data = json.loads(output)
                if isinstance(data, dict):
                    data = [data]
                    
                for item in data:
                    name = item.get("FriendlyName")
                    device_class = item.get("Class")
                    if name:
                        devices.append({
                            "name": name,
                            "type": "USB",
                            "status": "Active",
                            "ip": f"USB-{device_class}",
                            "duration": "Plugged in"
                        })
            except json.JSONDecodeError:
                pass

    except Exception as e:
        print(f"Error reading USB status: {e}")
    return devices





def get_all_real_connections() -> List[Dict]:
    """Aggregate all real hardware connections."""
    all_connections = []
    all_connections.extend(get_wifi_status())
    all_connections.extend(get_bluetooth_devices())
    all_connections.extend(get_usb_devices())
    return all_connections

if __name__ == "__main__":
    # Test script directly when run standalone
    import json
    print("Fetching real hardware connections...")
    connections = get_all_real_connections()
    print(json.dumps(connections, indent=2))
