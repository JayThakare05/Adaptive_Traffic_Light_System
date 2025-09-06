def decide_signal_timing(vehicle_count):
    if vehicle_count > 20:
        return {"green": 60, "red": 30}
    else:
        return {"green": 30, "red": 60}

if __name__ == "__main__":
    result = decide_signal_timing(25)
    print("Signal decision:", result)
