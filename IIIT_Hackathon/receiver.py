import socket
import threading
import tkinter as tk
import sounddevice as sd
import numpy as np
import speech_recognition as sr
import pyttsx3
from scipy.io.wavfile import write
import tempfile
import os
import time

# CONFIG
PORT = 5005
BROADCAST_IP = "255.255.255.255"
SAMPLE_RATE = 16000
DURATION = 3

# NETWORK
recv_sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
recv_sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
recv_sock.bind(("", PORT))

send_sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
send_sock.setsockopt(socket.SOL_SOCKET, socket.SO_BROADCAST, 1)

LOCAL_IP = socket.gethostbyname(socket.gethostname())

# STORE KNOWN NODES
nodes = set()

# SPEECH
recognizer = sr.Recognizer()
engine = pyttsx3.init()

# 🔍 DISCOVERY BROADCAST
def broadcast_presence():
    while True:
        try:
            send_sock.sendto(b"HELLO", (BROADCAST_IP, PORT))
            time.sleep(2)
        except:
            pass

# 🎤 RECORD
def record_audio():
    audio = sd.rec(int(DURATION * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype='int16')
    sd.wait()
    return audio

# 🎤 STT
def speech_to_text(audio_data):
    try:
        file = tempfile.mktemp(".wav")
        write(file, SAMPLE_RATE, audio_data)

        with sr.AudioFile(file) as source:
            audio = recognizer.record(source)

        text = recognizer.recognize_google(audio)
        os.remove(file)

        print("You:", text)
        return text

    except Exception as e:
        print("STT failed:", e)
        return None

# 🔊 TTS
def speak(text):
    engine.say(text)
    engine.runAndWait()

# 📡 SEND TO ALL DISCOVERED NODES
def send_text(text):
    for ip in nodes:
        try:
            send_sock.sendto(text.encode(), (ip, PORT))
            print("📡 Sent to", ip)
        except:
            pass

# 🎤 MAIN
def talk():
    audio = record_audio()
    text = speech_to_text(audio)
    if text:
        send_text(text)

# 📡 RECEIVE + DISCOVERY
def receive():
    print("📡 Listening...")

    while True:
        data, addr = recv_sock.recvfrom(1024)
        ip = addr[0]

        if ip == LOCAL_IP:
            continue

        # 👋 DISCOVERY
        if data == b"HELLO":
            if ip not in nodes:
                nodes.add(ip)
                print("✅ New node:", ip)
            continue

        # 💬 NORMAL MESSAGE
        msg = data.decode()
        print(f"📩 {ip}: {msg}")
        speak(msg)

# GUI
def start():
    threading.Thread(target=receive, daemon=True).start()
    threading.Thread(target=broadcast_presence, daemon=True).start()
    print("🚀 Auto-discovery started")

def press(e):
    threading.Thread(target=talk, daemon=True).start()

root = tk.Tk()
root.title("Auto Walkie")

tk.Button(root, text="Start", command=start).pack(pady=20)

btn = tk.Button(root, text="Talk")
btn.pack(pady=20)
btn.bind("<ButtonPress-1>", press)

root.mainloop()