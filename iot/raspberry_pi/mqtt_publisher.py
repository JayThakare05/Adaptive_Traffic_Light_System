import paho.mqtt.client as mqtt
import json
import time

client = mqtt.Client()
client.connect("broker.hivemq.com", 1883, 60)

while True:
    data = {"location": "Signal_1", "vehicleCount": 10}
    client.publish("traffic/data", json.dumps(data))
    print("Published data:", data)
    time.sleep(5)
