FROM python:3.10
WORKDIR /app
COPY ml_model/requirements.txt .
RUN pip install -r requirements.txt
COPY ml_model/ .
CMD ["python", "inference/signal_controller.py"]
