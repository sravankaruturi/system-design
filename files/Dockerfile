# Start from the official Python base image
FROM python:3.9-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the requirements file into the container
COPY requirements.txt .

# Install the Python dependencies from the requirements file
RUN pip install -r requirements.txt

# Copy your application code into the container
COPY app.py .

# Define the command that will run when the container starts
CMD ["python", "app.py"]