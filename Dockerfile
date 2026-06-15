FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Expose port 80
EXPOSE 80

# Run Gunicorn to serve the Flask app
CMD ["gunicorn", "--bind", "0.0.0.0:80", "--preload", "app:app"]
