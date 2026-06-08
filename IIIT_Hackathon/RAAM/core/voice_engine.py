import pyttsx3
import speech_recognition as sr
from PyQt6.QtCore import QThread, pyqtSignal, QObject
import queue
import platform
import os

class TTSWorker(QObject):
    def __init__(self, message_queue):
        super().__init__()
        self.message_queue = message_queue
        self.engine = None

    def run(self):
        # Initialize engine in the thread that uses it
        try:
            self.engine = pyttsx3.init()
            # Configure voice
            voices = self.engine.getProperty('voices')
            for voice in voices:
                if "female" in voice.name.lower() or "samantha" in voice.name.lower():
                    self.engine.setProperty('voice', voice.id)
                    break
        except Exception as e:
            print(f"TTS Init Error: {e}")

        while True:
            text = self.message_queue.get()
            if text is None: # Sentinel to stop
                break
            
            try:
                # macOS specific stable fallback
                if platform.system() == "Darwin":
                    os.system(f'say "{text}"')
                else:
                    if self.engine:
                        self.engine.say(text)
                        self.engine.runAndWait()
            except Exception as e:
                print(f"TTS Speak Error: {e}")

class VoiceWorker(QObject):
    """
    Worker for handling long-running speech recognition tasks
    """
    text_recognized = pyqtSignal(str)
    
    def __init__(self):
        super().__init__()
        self.recognizer = sr.Recognizer()
        self.microphone = sr.Microphone()
        self.is_listening = False

    def start_listening(self):
        self.is_listening = True
        with self.microphone as source:
            try:
                self.recognizer.adjust_for_ambient_noise(source)
            except Exception:
                pass # No mic
                
            while self.is_listening:
                try:
                    # Listen with a timeout to allow checking is_listening flag
                    audio = self.recognizer.listen(source, timeout=1, phrase_time_limit=5)
                    text = self.recognizer.recognize_google(audio)
                    self.text_recognized.emit(text.lower())
                except sr.WaitTimeoutError:
                    continue
                except sr.UnknownValueError:
                    pass 
                except sr.RequestError:
                    self.text_recognized.emit("error: network")
                except Exception as e:
                    print(f"Voice Error: {e}")

    def stop_listening(self):
        self.is_listening = False


class VoiceEngine(QObject):
    def __init__(self):
        super().__init__()
        self.tts_queue = queue.Queue()
        
        # Start TTS Thread
        self.tts_thread = QThread()
        self.tts_worker = TTSWorker(self.tts_queue)
        self.tts_worker.moveToThread(self.tts_thread)
        self.tts_thread.started.connect(self.tts_worker.run)
        self.tts_thread.start()

        self.stt_thread = None
        self.stt_worker = None

    def speak(self, text):
        """Non-blocking speak via Queue"""
        self.tts_queue.put(text)

    def start_recognition_thread(self, callback):
        self.stt_thread = QThread()
        self.stt_worker = VoiceWorker()
        self.stt_worker.moveToThread(self.stt_thread)
        
        self.stt_thread.started.connect(self.stt_worker.start_listening)
        self.stt_worker.text_recognized.connect(callback)
        
        self.stt_thread.start()

    def stop_recognition(self):
        if self.stt_worker:
            self.stt_worker.stop_listening()
        if self.stt_thread:
            self.stt_thread.quit()
            self.stt_thread.wait()
            
        # Stop TTS
        self.tts_queue.put(None)
        if self.tts_thread:
            self.tts_thread.quit()
            self.tts_thread.wait()
