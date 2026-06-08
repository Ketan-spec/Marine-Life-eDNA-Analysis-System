import os
# Load Groq API Key from environment variables. Do not hardcode secrets.
if not os.environ.get('GROQ_API_KEY'):
    os.environ['GROQ_API_KEY'] = 'YOUR_GROQ_API_KEY_HERE'

import sounddevice as sd
from scipy.io.wavfile import write
from groq import Groq
import pyttsx3
from threading import Thread

from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.button import Button
from kivy.uix.label import Label
from kivy.uix.textinput import TextInput
from kivy.uix.scrollview import ScrollView
from kivy.clock import Clock
from kivy.core.window import Window
from kivy.utils import get_color_from_hex

# ============================================================================
# TTS Engine
# ============================================================================
tts_engine = pyttsx3.init()
tts_engine.setProperty("rate", 165)
tts_engine.setProperty("volume", 1.0)

def text_to_speech(text: str):
    """Convert text to speech in a separate thread"""
    def speak():
        tts_engine.say(text)
        tts_engine.runAndWait()
    
    Thread(target=speak, daemon=True).start()

# ============================================================================
# STT Engine
# ============================================================================
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

SAMPLE_RATE = 16000
DURATION = 5  # seconds
AUDIO_FILE = "input.wav"

def record_audio():
    """Record audio from microphone"""
    print("🎤 Listening... Speak now")
    audio = sd.rec(
        int(DURATION * SAMPLE_RATE),
        samplerate=SAMPLE_RATE,
        channels=1,
        dtype="int16"
    )
    sd.wait()
    write(AUDIO_FILE, SAMPLE_RATE, audio)
    print("✅ Recording complete")

def speech_to_text() -> str:
    """Convert speech to text using Groq Whisper"""
    record_audio()
    
    with open(AUDIO_FILE, "rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            file=audio_file,
            model="whisper-large-v3",
            response_format="text"
        )
    
    return transcription

# ============================================================================
# AI Helpline
# ============================================================================
def get_ai_response(user_query: str) -> str:
    """Get AI response for emergency situation"""
    system_prompt = """You are an AI Road Emergency Helpline Assistant.
Your role is to:
1. Assess the severity of the emergency
2. Provide immediate safety instructions
3. Suggest next steps for help
4. Keep responses clear, calm, and actionable
5. Prioritize user safety above all

Be concise but thorough. Use bullet points for clarity."""

    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_query}
            ],
            temperature=0.7,
            max_tokens=500
        )
        return completion.choices[0].message.content
    except Exception as e:
        return f"Error: Unable to process request. {str(e)}"

# ============================================================================
# Kivy UI
# ============================================================================

class HelplineApp(App):
    def build(self):
        # Set window properties
        Window.clearcolor = get_color_from_hex('#FFFFFF')
        Window.size = (900, 750)
        
        self.conversation_history = []
        
        # Main layout
        main_layout = BoxLayout(orientation='vertical', padding=30, spacing=20)
        
        # Header
        header = Label(
            text='AI ROAD EMERGENCY HELPLINE',
            size_hint=(1, 0.08),
            font_size='24sp',
            bold=True,
            color=get_color_from_hex('#000000')
        )
        main_layout.add_widget(header)
        
        # Input section label
        input_label = Label(
            text='Describe Your Emergency',
            size_hint=(1, 0.05),
            font_size='14sp',
            bold=True,
            color=get_color_from_hex('#333333'),
            halign='left',
            valign='middle'
        )
        input_label.bind(size=input_label.setter('text_size'))
        main_layout.add_widget(input_label)
        
        # Input text box
        self.input_box = TextInput(
            hint_text='Type or speak your emergency here...',
            size_hint=(1, 0.15),
            multiline=True,
            font_size='12sp',
            background_color=get_color_from_hex('#FAFAFA'),
            foreground_color=get_color_from_hex('#000000'),
            cursor_color=get_color_from_hex('#000000'),
            padding=[15, 15]
        )
        main_layout.add_widget(self.input_box)
        
        # Action buttons
        button_layout = BoxLayout(size_hint=(1, 0.08), spacing=15)
        
        self.speak_btn = Button(
            text='🎤 Voice Input',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        self.speak_btn.bind(on_press=self.handle_speech_input)
        
        self.send_btn = Button(
            text='Get Help',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        self.send_btn.bind(on_press=self.process_query)
        
        self.clear_btn = Button(
            text='🔄 Clear/New Emergency',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        self.clear_btn.bind(on_press=self.clear_inputs)
        
        button_layout.add_widget(self.speak_btn)
        button_layout.add_widget(self.send_btn)
        button_layout.add_widget(self.clear_btn)
        main_layout.add_widget(button_layout)
        
        # Response section label
        response_label = Label(
            text='Helpline Response & History',
            size_hint=(1, 0.05),
            font_size='14sp',
            bold=True,
            color=get_color_from_hex('#333333'),
            halign='left',
            valign='middle'
        )
        response_label.bind(size=response_label.setter('text_size'))
        main_layout.add_widget(response_label)
        
        # Response text box with scroll
        scroll = ScrollView(size_hint=(1, 0.35))
        self.response_box = TextInput(
            readonly=True,
            size_hint=(1, None),
            font_size='12sp',
            background_color=get_color_from_hex('#FAFAFA'),
            foreground_color=get_color_from_hex('#000000'),
            padding=[15, 15]
        )
        self.response_box.bind(minimum_height=self.response_box.setter('height'))
        scroll.add_widget(self.response_box)
        main_layout.add_widget(scroll)
        
        # Car simulator section label
        car_label = Label(
            text='Car Simulator - Trigger Failures',
            size_hint=(1, 0.05),
            font_size='14sp',
            bold=True,
            color=get_color_from_hex('#333333'),
            halign='left',
            valign='middle'
        )
        car_label.bind(size=car_label.setter('text_size'))
        main_layout.add_widget(car_label)
        
        # Car simulator buttons
        car_layout = BoxLayout(size_hint=(1, 0.08), spacing=15)
        
        engine_btn = Button(
            text='Engine Failure',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        engine_btn.bind(on_press=lambda x: self.trigger_car_failure(
            "Engine failure detected! Car stopped on the highway."
        ))
        
        tire_btn = Button(
            text='Tire Burst',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        tire_btn.bind(on_press=lambda x: self.trigger_car_failure(
            "Tire burst on highway! Vehicle cannot move."
        ))
        
        brake_btn = Button(
            text='Brake Failure',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        brake_btn.bind(on_press=lambda x: self.trigger_car_failure(
            "Brake failure! Cannot stop the car safely."
        ))
        
        accident_btn = Button(
            text='Accident Detected',
            background_color=get_color_from_hex('#000000'),
            color=get_color_from_hex('#FFFFFF'),
            font_size='12sp',
            bold=True
        )
        accident_btn.bind(on_press=lambda x: self.trigger_car_failure(
            "Car accident occurred! Immediate help needed."
        ))
        
        car_layout.add_widget(engine_btn)
        car_layout.add_widget(tire_btn)
        car_layout.add_widget(brake_btn)
        car_layout.add_widget(accident_btn)
        main_layout.add_widget(car_layout)
        
        return main_layout
    
    def clear_inputs(self, instance):
        """Clear input box only"""
        self.input_box.text = ''
        self.input_box.focus = True
    
    def append_response(self, text):
        """Append text to response box"""
        self.response_box.text += text
        # Scroll to bottom
        self.response_box.cursor = (0, len(self.response_box.text))
    
    def handle_speech_input(self, instance):
        """Handle voice input from user"""
        self.append_response("\n🎤 Listening... Please speak clearly.\n")
        
        def process_speech():
            try:
                spoken_text = speech_to_text()
                Clock.schedule_once(lambda dt: self._update_speech_result(spoken_text))
            except Exception as e:
                Clock.schedule_once(lambda dt: self._update_speech_error(str(e)))
        
        # Run in separate thread to avoid blocking UI
        Thread(target=process_speech, daemon=True).start()
    
    def _update_speech_result(self, spoken_text):
        """Update UI with speech recognition result"""
        self.input_box.text = spoken_text
        self.append_response(f"✓ Speech captured: '{spoken_text}'\n")
        # Automatically process the query
        self.process_query(None)
    
    def _update_speech_error(self, error):
        """Update UI with speech recognition error"""
        self.append_response(
            f"❌ Could not capture speech. Please try again or type your emergency.\nError: {error}\n"
        )
    
    def process_query(self, instance):
        """Process user emergency query"""
        user_text = self.input_box.text.strip()
        if not user_text:
            self.append_response("⚠️ Please describe your emergency before requesting help.\n")
            return
        
        # Add separator for new query
        if self.conversation_history:
            self.append_response("\n" + "="*60 + "\n")
        
        self.append_response(f"📝 YOUR EMERGENCY: {user_text}\n")
        self.append_response("⏳ Processing emergency request...\n")
        
        def get_response():
            try:
                ai_response = get_ai_response(user_text)
                Clock.schedule_once(lambda dt: self._update_ai_response(user_text, ai_response))
            except Exception as e:
                Clock.schedule_once(lambda dt: self._update_ai_error(str(e)))
        
        # Run in separate thread
        Thread(target=get_response, daemon=True).start()
    
    def _update_ai_response(self, user_text, ai_response):
        """Update UI with AI response"""
        self.append_response(f"\n🚨 EMERGENCY ASSESSMENT:\n{'-' * 50}\n")
        self.append_response(ai_response)
        self.append_response(f"\n{'-' * 50}\n")
        
        # Store in history
        self.conversation_history.append({
            'query': user_text,
            'response': ai_response
        })
        
        # Generate voice response
        text_to_speech(ai_response)
        
        # Clear input
        self.input_box.text = ''
        self.input_box.focus = True
    
    def _update_ai_error(self, error):
        """Update UI with AI error"""
        self.append_response(f"❌ Error processing request: {error}\n")
    
    def trigger_car_failure(self, failure_text):
        """Simulate car failure and get AI response"""
        # Add separator
        if self.conversation_history or self.response_box.text:
            self.append_response("\n" + "="*60 + "\n")
        
        self.input_box.text = failure_text
        self.append_response(f"🚗 SYSTEM ALERT: {failure_text}\n\n")
        self.append_response("📡 Notifying emergency services...\n")
        
        def get_response():
            try:
                ai_response = get_ai_response(failure_text)
                Clock.schedule_once(lambda dt: self._update_car_failure_response(failure_text, ai_response))
            except Exception as e:
                Clock.schedule_once(lambda dt: self._update_car_failure_error(str(e)))
        
        # Run in separate thread
        Thread(target=get_response, daemon=True).start()
    
    def _update_car_failure_response(self, failure_text, ai_response):
        """Update UI with car failure AI response"""
        self.append_response(f"\n🤖 AI HELPLINE RESPONSE:\n{'-' * 50}\n")
        self.append_response(ai_response)
        self.append_response(f"\n{'-' * 50}\n")
        
        # Demo notifications
        self.append_response("\n📞 SERVICE NOTIFICATIONS:\n")
        self.append_response("  ✓ Nearby garage notified (demo)\n")
        self.append_response("  ✓ Medical services alerted (demo)\n")
        self.append_response("  ✓ Location shared with authorities (demo)\n")
        
        # Store in history
        self.conversation_history.append({
            'query': failure_text,
            'response': ai_response,
            'type': 'car_failure'
        })
        
        # Generate voice response
        text_to_speech(ai_response)
        
        # Clear input
        self.input_box.text = ''
        self.input_box.focus = True
    
    def _update_car_failure_error(self, error):
        """Update UI with car failure error"""
        self.append_response(f"❌ Error processing car failure: {error}\n")


if __name__ == '__main__':
    HelplineApp().run()