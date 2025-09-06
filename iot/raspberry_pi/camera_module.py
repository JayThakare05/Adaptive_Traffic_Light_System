import cv2
import time

def capture_vehicle_count():
    # Dummy code: Just print
    print("Capturing vehicles...")
    return 5

if __name__ == "__main__":
    while True:
        count = capture_vehicle_count()
        print(f"Detected vehicles: {count}")
        time.sleep(5)
