import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WebView } from 'react-native-webview';
import { View, StyleSheet, Button } from 'react-native';

const Stack = createNativeStackNavigator();


const ScreenrouteHistory = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Route History</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
<!-- Main Container -->
<div class="relative flex h-screen w-full max-w-md mx-auto flex-col bg-background-light dark:bg-background-dark overflow-hidden border-x border-slate-200 dark:border-slate-800">
<!-- Header -->
<header class="flex items-center bg-white dark:bg-slate-900 px-4 py-4 sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
<button class="text-primary p-1 hover:bg-primary/10 rounded-full transition-colors">
<span class="material-symbols-outlined align-middle">arrow_back</span>
</button>
<h1 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight ml-2 flex-1">Route History</h1>
<button class="text-slate-500 p-1">
<span class="material-symbols-outlined align-middle">more_vert</span>
</button>
</header>
<!-- Scrollable Content -->
<div class="flex-1 overflow-y-auto hide-scrollbar pb-24">
<!-- Impact Summary Card -->
<div class="p-4">
<div class="relative overflow-hidden flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-white dark:bg-slate-900 p-5 border border-slate-100 dark:border-slate-800">
<div class="flex justify-between items-start mb-4">
<div>
<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Impact Summary</p>
<p class="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">25% reduction</p>
<p class="text-primary text-sm font-semibold">Saved this month</p>
</div>
<div class="bg-primary/10 p-3 rounded-full text-primary">
<span class="material-symbols-outlined text-3xl">eco</span>
</div>
</div>
<div class="grid grid-cols-2 gap-4 mt-2">
<div class="bg-background-light dark:bg-slate-800 p-3 rounded-lg">
<p class="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">Exposure Saved</p>
<p class="text-slate-900 dark:text-white text-lg font-bold">4.2k AQI-h</p>
</div>
<div class="bg-background-light dark:bg-slate-800 p-3 rounded-lg">
<p class="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">Healthier Miles</p>
<p class="text-slate-900 dark:text-white text-lg font-bold">124 mi</p>
</div>
</div>
</div>
</div>
<!-- Weekly Progress (User Incentive) -->
<div class="px-4 pb-4">
<div class="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-center mb-2">
<h3 class="text-slate-900 dark:text-white text-base font-bold">Weekly Progress</h3>
<span class="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">-12% AQI Avg</span>
</div>
<div class="flex items-baseline gap-2 mb-4">
<p class="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">85</p>
<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Avg Daily AQI</p>
</div>
<!-- Simplified Graph -->
<div class="h-32 w-full mt-2">
<svg fill="none" height="100%" preserveaspectratio="none" viewbox="0 0 478 150" width="100%" xmlns="http://www.w3.org/2000/svg">
<path d="M0 109C18 109 18 21 36 21C54 21 54 41 72 41C90 41 90 93 108 93C127 93 127 33 145 33C163 33 163 101 181 101C199 101 199 61 217 61C236 61 236 45 254 45C272 45 272 121 290 121C308 121 308 149 326 149C344 149 344 1 363 1C381 1 381 81 399 81C417 81 417 129 435 129C453 129 453 25 472 25" stroke="#4a8fe3" stroke-linecap="round" stroke-width="4"></path>
<defs>
<lineargradient id="chartGradient" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#4a8fe3" stop-opacity="0.2"></stop>
<stop offset="100%" stop-color="#4a8fe3" stop-opacity="0"></stop>
</lineargradient>
</defs>
<path d="M0 109C18 109 18 21 36 21C54 21 54 41 72 41C90 41 90 93 108 93C127 93 127 33 145 33C163 33 163 101 181 101C199 101 199 61 217 61C236 61 236 45 254 45C272 45 272 121 290 121C308 121 308 149 326 149C344 149 344 1 363 1C381 1 381 81 399 81C417 81 417 129 435 129C453 129 453 25 472 25V150H0V109Z" fill="url(#chartGradient)"></path>
</svg>
</div>
<div class="flex justify-between mt-2 px-1">
<span class="text-slate-400 text-[10px] font-bold">M</span>
<span class="text-slate-400 text-[10px] font-bold">T</span>
<span class="text-slate-400 text-[10px] font-bold">W</span>
<span class="text-slate-400 text-[10px] font-bold">T</span>
<span class="text-slate-400 text-[10px] font-bold">F</span>
<span class="text-primary text-[10px] font-bold">S</span>
<span class="text-slate-400 text-[10px] font-bold">S</span>
</div>
</div>
</div>
<!-- Commute History List -->
<div class="px-4">
<h3 class="text-slate-900 dark:text-white text-lg font-bold leading-tight mb-4">Recent Commutes</h3>
<div class="space-y-4">
<!-- History Entry 1 -->
<div class="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-start mb-3">
<div>
<h4 class="text-slate-900 dark:text-white font-bold text-base">Work Commute</h4>
<p class="text-slate-500 dark:text-slate-400 text-xs font-medium">Today • 8:45 AM</p>
</div>
<span class="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2 py-1 rounded-lg">-54% Exposure</span>
</div>
<div class="flex gap-4 items-center mb-4">
<div class="w-20 h-20 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
<img class="w-full h-full object-cover" data-alt="Small map thumbnail showing a winding route through a city" data-location="San Francisco" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2A82g5Ufxw6PqEu8rQVrhHu_LYYaX4O4xOsprxmyQgpD9oBWcLV_Md3Aqh6lkK_xd7mOO5-v1tUPHYiagDvuXKzboqXIIG631KWTZCgjS6fKPz6dftmLP0EY71F_G_YKK6s0h94s8QK-6Vyn35FjfN912M-Qb8mBv4rz3tWqMTbMuGH5dxNis0kEJ1X9adWXRND22jLDaspnChS2ggufsnhBVzKtrCD4Q-AOz9cWU5nbSXHDKHRKmvPW2Ne2XSKhJTmOZFRTC1NA"/>
</div>
<div class="flex-1 space-y-2">
<div class="flex items-center justify-between text-xs">
<span class="text-slate-500 dark:text-slate-400">Old Route</span>
<span class="text-slate-900 dark:text-white font-bold">AQI 142</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-orange-400 h-full w-4/5"></div>
</div>
<div class="flex items-center justify-between text-xs">
<span class="text-primary font-bold">Taken Route</span>
<span class="text-emerald-500 font-bold">AQI 65</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-emerald-500 h-full w-1/3"></div>
</div>
</div>
</div>
<div class="flex items-center gap-4 pt-3 border-t border-slate-50 dark:border-slate-800">
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">schedule</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">24 min</span>
</div>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">distance</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">8.2 mi</span>
</div>
</div>
</div>
<!-- History Entry 2 -->
<div class="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-start mb-3">
<div>
<h4 class="text-slate-900 dark:text-white font-bold text-base">Evening Run</h4>
<p class="text-slate-500 dark:text-slate-400 text-xs font-medium">Yesterday • 6:15 PM</p>
</div>
<span class="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2 py-1 rounded-lg">-38% Exposure</span>
</div>
<div class="flex gap-4 items-center mb-4">
<div class="w-20 h-20 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
<img class="w-full h-full object-cover" data-alt="Small map thumbnail showing a circular route in a park" data-location="Central Park" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbl91Mq1QSksEquZGSv8WdkKLuedemEU3tLIIgIcDsqBFhtZEhWnYpvZFl_68yL33d3R5eFrtd7c7OWksK7pMATBHc4raXOwERlcZZ2OWqOZb3q9KAI3piWvxTgcMxEr5BGP3vwId1MXis8D-CPZDHS2jmEUfWuDbri2fr5h2JrW1R2obNLOrQo53ZfRZx4ZKFh0KyKBMSuaUDvYM6S7_vA6tby5ZAqIjobwxQ7Xa7M5CCYsJYGMUGSA4nfByveJOuf4NdWfnHXSQ"/>
</div>
<div class="flex-1 space-y-2">
<div class="flex items-center justify-between text-xs">
<span class="text-slate-500 dark:text-slate-400">Old Route</span>
<span class="text-slate-900 dark:text-white font-bold">AQI 110</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-yellow-400 h-full w-3/5"></div>
</div>
<div class="flex items-center justify-between text-xs">
<span class="text-primary font-bold">Taken Route</span>
<span class="text-emerald-500 font-bold">AQI 68</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-emerald-500 h-full w-2/5"></div>
</div>
</div>
</div>
<div class="flex items-center gap-4 pt-3 border-t border-slate-50 dark:border-slate-800">
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">schedule</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">45 min</span>
</div>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">distance</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">3.5 mi</span>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Bottom Navigation Bar -->
<div class="absolute bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex justify-around px-4 pb-6 pt-3">
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">map</span>
<p class="text-[10px] font-bold uppercase tracking-widest">Map</p>
</a>
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">history</span>
<p class="text-[10px] font-bold uppercase tracking-widest">History</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">analytics</span>
<p class="text-[10px] font-bold uppercase tracking-widest">Stats</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">person</span>
<p class="text-[10px] font-bold uppercase tracking-widest">Profile</p>
</a>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenrouteHistoryWithAchievements = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Route History</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
<!-- Main Container -->
<div class="relative flex h-screen w-full max-w-md mx-auto flex-col bg-background-light dark:bg-background-dark overflow-hidden border-x border-slate-200 dark:border-slate-800">
<!-- Header -->
<header class="flex items-center bg-white dark:bg-slate-900 px-4 py-4 sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
<button class="text-primary p-1 hover:bg-primary/10 rounded-full transition-colors">
<span class="material-symbols-outlined align-middle">arrow_back</span>
</button>
<h1 class="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight ml-2 flex-1">Route History</h1>
<button class="text-slate-500 p-1">
<span class="material-symbols-outlined align-middle">more_vert</span>
</button>
</header>
<!-- Scrollable Content -->
<div class="flex-1 overflow-y-auto hide-scrollbar pb-24">
<!-- Impact Summary Card -->
<div class="p-4">
<div class="relative overflow-hidden flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-white dark:bg-slate-900 p-5 border border-slate-100 dark:border-slate-800">
<div class="flex justify-between items-start mb-4">
<div>
<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Impact Summary</p>
<p class="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">25% reduction</p>
<p class="text-primary text-sm font-semibold">Saved this month</p>
</div>
<div class="bg-primary/10 p-3 rounded-full text-primary">
<span class="material-symbols-outlined text-3xl">eco</span>
</div>
</div>
<div class="grid grid-cols-2 gap-4 mt-2">
<div class="bg-background-light dark:bg-slate-800 p-3 rounded-lg">
<p class="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">Exposure Saved</p>
<p class="text-slate-900 dark:text-white text-lg font-bold">4.2k AQI-h</p>
</div>
<div class="bg-background-light dark:bg-slate-800 p-3 rounded-lg">
<p class="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">Healthier Miles</p>
<p class="text-slate-900 dark:text-white text-lg font-bold">124 mi</p>
</div>
</div>
</div>
</div><div class="px-4 pb-4">
<div class="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-center mb-4">
<h3 class="text-slate-900 dark:text-white text-base font-bold">Recent Achievements</h3>
<button class="text-primary text-xs font-bold flex items-center gap-1">
        View all <span class="material-symbols-outlined text-sm">chevron_right</span>
</button>
</div>
<div class="flex gap-6 overflow-x-auto hide-scrollbar py-1">
<div class="flex flex-col items-center gap-2 min-w-[70px]">
<div class="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600">
<span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'FILL' 1">workspace_premium</span>
</div>
<p class="text-slate-600 dark:text-slate-300 text-[10px] font-bold text-center leading-tight">Green Hero</p>
</div>
<div class="flex flex-col items-center gap-2 min-w-[70px]">
<div class="w-14 h-14 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600">
<span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'FILL' 1">bolt</span>
</div>
<p class="text-slate-600 dark:text-slate-300 text-[10px] font-bold text-center leading-tight">7 Day Streak</p>
</div>
<div class="flex flex-col items-center gap-2 min-w-[70px]">
<div class="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center text-blue-600">
<span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'FILL' 1">directions_bike</span>
</div>
<p class="text-slate-600 dark:text-slate-300 text-[10px] font-bold text-center leading-tight">Clean Commuter</p>
</div>
</div>
</div>
</div>
<!-- Weekly Progress (User Incentive) -->
<div class="px-4 pb-4">
<div class="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-center mb-2">
<h3 class="text-slate-900 dark:text-white text-base font-bold">Weekly Progress</h3>
<span class="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">-12% AQI Avg</span>
</div>
<div class="flex items-baseline gap-2 mb-4">
<p class="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">85</p>
<p class="text-slate-500 dark:text-slate-400 text-sm font-medium">Avg Daily AQI</p>
</div>
<!-- Simplified Graph -->
<div class="h-32 w-full mt-2">
<svg fill="none" height="100%" preserveaspectratio="none" viewbox="0 0 478 150" width="100%" xmlns="http://www.w3.org/2000/svg">
<path d="M0 109C18 109 18 21 36 21C54 21 54 41 72 41C90 41 90 93 108 93C127 93 127 33 145 33C163 33 163 101 181 101C199 101 199 61 217 61C236 61 236 45 254 45C272 45 272 121 290 121C308 121 308 149 326 149C344 149 344 1 363 1C381 1 381 81 399 81C417 81 417 129 435 129C453 129 453 25 472 25" stroke="#4a8fe3" stroke-linecap="round" stroke-width="4"></path>
<defs>
<lineargradient id="chartGradient" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#4a8fe3" stop-opacity="0.2"></stop>
<stop offset="100%" stop-color="#4a8fe3" stop-opacity="0"></stop>
</lineargradient>
</defs>
<path d="M0 109C18 109 18 21 36 21C54 21 54 41 72 41C90 41 90 93 108 93C127 93 127 33 145 33C163 33 163 101 181 101C199 101 199 61 217 61C236 61 236 45 254 45C272 45 272 121 290 121C308 121 308 149 326 149C344 149 344 1 363 1C381 1 381 81 399 81C417 81 417 129 435 129C453 129 453 25 472 25V150H0V109Z" fill="url(#chartGradient)"></path>
</svg>
</div>
<div class="flex justify-between mt-2 px-1">
<span class="text-slate-400 text-[10px] font-bold">M</span>
<span class="text-slate-400 text-[10px] font-bold">T</span>
<span class="text-slate-400 text-[10px] font-bold">W</span>
<span class="text-slate-400 text-[10px] font-bold">T</span>
<span class="text-slate-400 text-[10px] font-bold">F</span>
<span class="text-primary text-[10px] font-bold">S</span>
<span class="text-slate-400 text-[10px] font-bold">S</span>
</div>
</div>
</div>
<!-- Commute History List -->
<div class="px-4">
<h3 class="text-slate-900 dark:text-white text-lg font-bold leading-tight mb-4">Recent Commutes</h3>
<div class="space-y-4">
<!-- History Entry 1 -->
<div class="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-start mb-3">
<div>
<h4 class="text-slate-900 dark:text-white font-bold text-base">Work Commute</h4>
<p class="text-slate-500 dark:text-slate-400 text-xs font-medium">Today • 8:45 AM</p>
</div>
<span class="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2 py-1 rounded-lg">-54% Exposure</span>
</div>
<div class="flex gap-4 items-center mb-4">
<div class="w-20 h-20 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
<img class="w-full h-full object-cover" data-alt="Small map thumbnail showing a winding route through a city" data-location="San Francisco" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2A82g5Ufxw6PqEu8rQVrhHu_LYYaX4O4xOsprxmyQgpD9oBWcLV_Md3Aqh6lkK_xd7mOO5-v1tUPHYiagDvuXKzboqXIIG631KWTZCgjS6fKPz6dftmLP0EY71F_G_YKK6s0h94s8QK-6Vyn35FjfN912M-Qb8mBv4rz3tWqMTbMuGH5dxNis0kEJ1X9adWXRND22jLDaspnChS2ggufsnhBVzKtrCD4Q-AOz9cWU5nbSXHDKHRKmvPW2Ne2XSKhJTmOZFRTC1NA"/>
</div>
<div class="flex-1 space-y-2">
<div class="flex items-center justify-between text-xs">
<span class="text-slate-500 dark:text-slate-400">Old Route</span>
<span class="text-slate-900 dark:text-white font-bold">AQI 142</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-orange-400 h-full w-4/5"></div>
</div>
<div class="flex items-center justify-between text-xs">
<span class="text-primary font-bold">Taken Route</span>
<span class="text-emerald-500 font-bold">AQI 65</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-emerald-500 h-full w-1/3"></div>
</div>
</div>
</div>
<div class="flex items-center gap-4 pt-3 border-t border-slate-50 dark:border-slate-800">
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">schedule</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">24 min</span>
</div>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">distance</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">8.2 mi</span>
</div>
</div>
</div>
<!-- History Entry 2 -->
<div class="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex justify-between items-start mb-3">
<div>
<h4 class="text-slate-900 dark:text-white font-bold text-base">Evening Run</h4>
<p class="text-slate-500 dark:text-slate-400 text-xs font-medium">Yesterday • 6:15 PM</p>
</div>
<span class="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2 py-1 rounded-lg">-38% Exposure</span>
</div>
<div class="flex gap-4 items-center mb-4">
<div class="w-20 h-20 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
<img class="w-full h-full object-cover" data-alt="Small map thumbnail showing a circular route in a park" data-location="Central Park" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbl91Mq1QSksEquZGSv8WdkKLuedemEU3tLIIgIcDsqBFhtZEhWnYpvZFl_68yL33d3R5eFrtd7c7OWksK7pMATBHc4raXOwERlcZZ2OWqOZb3q9KAI3piWvxTgcMxEr5BGP3vwId1MXis8D-CPZDHS2jmEUfWuDbri2fr5h2JrW1R2obNLOrQo53ZfRZx4ZKFh0KyKBMSuaUDvYM6S7_vA6tby5ZAqIjobwxQ7Xa7M5CCYsJYGMUGSA4nfByveJOuf4NdWfnHXSQ"/>
</div>
<div class="flex-1 space-y-2">
<div class="flex items-center justify-between text-xs">
<span class="text-slate-500 dark:text-slate-400">Old Route</span>
<span class="text-slate-900 dark:text-white font-bold">AQI 110</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-yellow-400 h-full w-3/5"></div>
</div>
<div class="flex items-center justify-between text-xs">
<span class="text-primary font-bold">Taken Route</span>
<span class="text-emerald-500 font-bold">AQI 68</span>
</div>
<div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="bg-emerald-500 h-full w-2/5"></div>
</div>
</div>
</div>
<div class="flex items-center gap-4 pt-3 border-t border-slate-50 dark:border-slate-800">
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">schedule</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">45 min</span>
</div>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-slate-400 text-sm">distance</span>
<span class="text-slate-600 dark:text-slate-300 text-xs font-medium">3.5 mi</span>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Bottom Navigation Bar -->
<div class="absolute bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex justify-around px-4 pb-6 pt-3">
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">map</span>
<p class="text-[10px] font-bold uppercase tracking-widest">Map</p>
</a>
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">history</span>
<p class="text-[10px] font-bold uppercase tracking-widest">History</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">analytics</span>
<p class="text-[10px] font-bold uppercase tracking-widest">Stats</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">person</span>
<p class="text-[10px] font-bold uppercase tracking-widest">Profile</p>
</a>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenrouteAchievements = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Route Achievements</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope"]
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .badge-gradient {
            background: radial-gradient(circle at 50% 50%, rgba(74, 143, 227, 0.2) 0%, transparent 70%);
        }
        .gold-glow {
            filter: drop-shadow(0 0 15px rgba(234, 179, 8, 0.4));
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
<!-- Header -->
<header class="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
<button class="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-900 dark:text-slate-100">arrow_back</span>
</button>
<h1 class="text-xl font-extrabold tracking-tight flex-1 text-center">Achievements</h1>
<div class="w-10"></div> <!-- Spacer for centering -->
</header>
<main class="flex-1 overflow-y-auto pb-24">
<!-- Featured Badge Section -->
<section class="px-4 py-8 text-center badge-gradient">
<div class="relative inline-block">
<div class="w-48 h-48 mx-auto bg-gradient-to-tr from-yellow-400 to-amber-600 rounded-full flex items-center justify-center gold-glow relative z-10">
<span class="material-symbols-outlined text-white text-7xl" style="font-variation-settings: 'FILL' 1">eco</span>
</div>
<!-- Decorative rings -->
<div class="absolute inset-0 border-4 border-yellow-500/20 rounded-full scale-125 animate-pulse"></div>
</div>
<div class="mt-6">
<h2 class="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Green Hero</h2>
<p class="text-primary font-bold text-lg mt-1 uppercase tracking-wider">50 Cleaner Routes</p>
<p class="text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">You've reached a major milestone in urban air protection!</p>
</div>
</section>
<!-- Streak Card Section -->
<section class="px-4 py-6">
<div class="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
<div class="flex items-center justify-between mb-6">
<div class="flex items-center gap-3">
<div class="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg">
<span class="material-symbols-outlined text-orange-500 font-bold" style="font-variation-settings: 'FILL' 1">local_fire_department</span>
</div>
<div>
<h3 class="font-bold text-lg">7 Day Healthy Streak</h3>
<p class="text-slate-500 text-sm">Perfect week for cleaner air!</p>
</div>
</div>
<span class="text-2xl font-black text-slate-900 dark:text-white">7<span class="text-sm font-medium text-slate-400">/7</span></span>
</div>
<!-- Weekly Calendar -->
<div class="flex justify-between items-center gap-2">
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">M</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">T</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">W</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">T</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">F</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">S</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
<div class="flex flex-col items-center gap-2 flex-1">
<span class="text-xs font-bold text-slate-400 uppercase">S</span>
<div class="w-full h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span class="material-symbols-outlined text-sm">check</span>
</div>
</div>
</div>
</div>
</section>
<!-- Badge Grid -->
<section class="px-4 py-6">
<h2 class="text-xl font-bold mb-6 flex items-center justify-between">
                Your Badge Collection
                <span class="text-sm font-medium text-primary">View All</span>
</h2>
<div class="grid grid-cols-3 gap-4">
<!-- Earned Badge 1 -->
<div class="flex flex-col items-center">
<div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg mb-2">
<span class="material-symbols-outlined text-white text-3xl" style="font-variation-settings: 'FILL' 1">forest</span>
</div>
<p class="text-[11px] font-bold text-center leading-tight">Park Path Regular</p>
</div>
<!-- Earned Badge 2 -->
<div class="flex flex-col items-center">
<div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-lg mb-2">
<span class="material-symbols-outlined text-white text-3xl" style="font-variation-settings: 'FILL' 1">directions_car</span>
</div>
<p class="text-[11px] font-bold text-center leading-tight">Commute King</p>
</div>
<!-- Earned Badge 3 -->
<div class="flex flex-col items-center">
<div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-400 to-fuchsia-600 flex items-center justify-center shadow-lg mb-2">
<span class="material-symbols-outlined text-white text-3xl" style="font-variation-settings: 'FILL' 1">distance</span>
</div>
<p class="text-[11px] font-bold text-center leading-tight">First 10 Miles</p>
</div>
<!-- Locked Badge 1 -->
<div class="flex flex-col items-center opacity-70">
<div class="w-20 h-20 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center mb-2 relative overflow-hidden group">
<span class="material-symbols-outlined text-slate-400 text-3xl">verified_user</span>
<div class="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
<span class="material-symbols-outlined text-white text-xl">lock</span>
</div>
</div>
<p class="text-[10px] text-slate-500 font-semibold text-center leading-tight mb-1">Air Quality Guardian</p>
<div class="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
<div class="bg-primary h-full w-[60%]"></div>
</div>
<p class="text-[9px] text-primary font-bold mt-1">12/20</p>
</div>
<!-- Locked Badge 2 -->
<div class="flex flex-col items-center opacity-70">
<div class="w-20 h-20 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center mb-2 relative overflow-hidden">
<span class="material-symbols-outlined text-slate-400 text-3xl">air</span>
<div class="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
<span class="material-symbols-outlined text-white text-xl">lock</span>
</div>
</div>
<p class="text-[10px] text-slate-500 font-semibold text-center leading-tight mb-1">Deep Breather</p>
<div class="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
<div class="bg-primary h-full w-[30%]"></div>
</div>
<p class="text-[9px] text-primary font-bold mt-1">3/10</p>
</div>
<!-- Locked Badge 3 -->
<div class="flex flex-col items-center opacity-70">
<div class="w-20 h-20 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center mb-2 relative overflow-hidden">
<span class="material-symbols-outlined text-slate-400 text-3xl">groups</span>
<div class="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
<span class="material-symbols-outlined text-white text-xl">lock</span>
</div>
</div>
<p class="text-[10px] text-slate-500 font-semibold text-center leading-tight mb-1">City Protector</p>
<div class="w-12 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
<div class="bg-primary h-full w-[10%]"></div>
</div>
<p class="text-[9px] text-primary font-bold mt-1">1/10</p>
</div>
</div>
</section>
<!-- Impact Stats -->
<section class="px-4 py-10 mt-4 border-t border-slate-200 dark:border-slate-800">
<h2 class="text-xl font-bold mb-6">Environmental Impact</h2>
<div class="grid grid-cols-2 gap-4">
<div class="bg-primary/10 dark:bg-primary/5 p-4 rounded-xl">
<span class="material-symbols-outlined text-primary mb-2">co2</span>
<p class="text-2xl font-black text-primary">12.4kg</p>
<p class="text-sm font-medium text-slate-600 dark:text-slate-400">Total CO2 Saved</p>
</div>
<div class="bg-emerald-500/10 dark:bg-emerald-500/5 p-4 rounded-xl">
<span class="material-symbols-outlined text-emerald-500 mb-2">pulmonology</span>
<p class="text-2xl font-black text-emerald-500">18%</p>
<p class="text-sm font-medium text-slate-600 dark:text-slate-400">Capacity Boost</p>
</div>
</div>
</section>
</main>
<!-- Bottom Navigation -->
<nav class="fixed bottom-0 w-full bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 pb-6 pt-3 z-20">
<div class="flex items-center justify-between max-w-md mx-auto">
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">home</span>
<span class="text-[10px] font-bold uppercase tracking-wider">Home</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">timeline</span>
<span class="text-[10px] font-bold uppercase tracking-wider">Timeline</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">notifications</span>
<span class="text-[10px] font-bold uppercase tracking-wider">Alerts</span>
</a>
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">insights</span>
<span class="text-[10px] font-bold uppercase tracking-wider">Insights</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-bold uppercase tracking-wider">Profile</span>
</a>
</div>
</nav>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenshareAchievementModal = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              colors: {
                "primary": "#4a8fe3",
                "background-light": "#f6f7f8",
                "background-dark": "#121820",
              },
              fontFamily: {
                "display": ["Manrope"]
              },
              borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
            },
          },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .achievement-gradient {
            background: linear-gradient(135deg, #e0f2fe 0%, #ccfbf1 100%);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display antialiased">
<!-- Background Content (Achievements Screen) -->
<div class="relative min-h-screen w-full overflow-hidden blur-sm brightness-90">
<!-- Header -->
<header class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
<h1 class="text-xl font-bold text-slate-900 dark:text-slate-100">Achievements</h1>
<span class="material-symbols-outlined text-slate-600 dark:text-slate-400">military_tech</span>
</header>
<!-- Stats Grid -->
<div class="p-4 grid grid-cols-2 gap-4">
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<p class="text-xs text-slate-500 dark:text-slate-400">Clean Air Points</p>
<p class="text-2xl font-bold text-primary">2,450</p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<p class="text-xs text-slate-500 dark:text-slate-400">Global Rank</p>
<p class="text-2xl font-bold text-primary">#142</p>
</div>
</div>
<!-- Badges List -->
<div class="px-4 space-y-4">
<div class="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl">
<div class="size-14 rounded-full bg-primary/20 flex items-center justify-center">
<span class="material-symbols-outlined text-primary text-3xl">eco</span>
</div>
<div>
<p class="font-bold text-slate-900 dark:text-slate-100">Green Hero</p>
<p class="text-sm text-slate-500">50 Cleaner Routes</p>
</div>
</div>
<div class="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl opacity-60">
<div class="size-14 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
<span class="material-symbols-outlined text-slate-400">air</span>
</div>
<div>
<p class="font-bold text-slate-900 dark:text-slate-100">Oxygen Master</p>
<p class="text-sm text-slate-500">100km in "Good" AQI</p>
</div>
</div>
</div>
<!-- Navigation Placeholder -->
<div class="fixed bottom-0 w-full border-t border-slate-200 bg-white dark:bg-slate-900 flex justify-around p-3">
<span class="material-symbols-outlined text-slate-400">home</span>
<span class="material-symbols-outlined text-slate-400">map</span>
<span class="material-symbols-outlined text-primary">military_tech</span>
<span class="material-symbols-outlined text-slate-400">person</span>
</div>
</div>
<!-- Modal Overlay -->
<div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-6">
<div class="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
<!-- Close Button -->
<button class="absolute top-4 right-4 z-10 size-10 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
<span class="material-symbols-outlined">close</span>
</button>
<!-- Modal Content -->
<div class="p-6">
<div class="text-center mb-6">
<h2 class="text-xl font-extrabold text-slate-900 dark:text-white">Share Your Impact</h2>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Inspire others to breathe cleaner</p>
</div>
<!-- Personalized Share Card -->
<div class="achievement-gradient rounded-xl p-8 aspect-[4/5] flex flex-col items-center justify-between shadow-inner relative overflow-hidden group">
<!-- Subtle pattern overlay -->
<div class="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
<div class="mt-4 flex flex-col items-center">
<div class="size-28 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 ring-8 ring-primary/10">
<span class="material-symbols-outlined text-6xl text-primary" style="font-variation-settings: 'FILL' 1">eco</span>
</div>
<h3 class="text-2xl font-black text-slate-900 uppercase tracking-tighter">Green Hero</h3>
</div>
<div class="text-center space-y-2 mb-4">
<p class="text-slate-800 font-bold leading-tight">50 Cleaner Routes</p>
<div class="h-px w-12 bg-primary/40 mx-auto"></div>
<p class="text-slate-700 text-sm font-medium">25% Total Exposure Reduction</p>
</div>
<div class="flex items-center gap-2 pt-4">
<span class="material-symbols-outlined text-primary text-xl">pulmonology</span>
<span class="text-primary font-extrabold text-sm tracking-widest uppercase">LungGuard AI</span>
</div>
</div>
<!-- Social Share Row -->
<div class="mt-8">
<p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-4">Share to social</p>
<div class="flex justify-between items-center px-2">
<button class="flex flex-col items-center gap-2 group">
<div class="size-12 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
<svg class="w-6 h-6 fill-current" viewbox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
</div>
<span class="text-[10px] text-slate-500 font-medium">Instagram</span>
</button>
<button class="flex flex-col items-center gap-2 group">
<div class="size-12 rounded-full bg-black flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
<svg class="w-5 h-5 fill-current" viewbox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
</div>
<span class="text-[10px] text-slate-500 font-medium">Twitter</span>
</button>
<button class="flex flex-col items-center gap-2 group">
<div class="size-12 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
<svg class="w-6 h-6 fill-current" viewbox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825/8.25 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
</div>
<span class="text-[10px] text-slate-500 font-medium">WhatsApp</span>
</button>
<button class="flex flex-col items-center gap-2 group">
<div class="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined">link</span>
</div>
<span class="text-[10px] text-slate-500 font-medium">Copy Link</span>
</button>
</div>
</div>
<!-- Action Buttons -->
<div class="mt-8 space-y-3">
<button class="w-full h-12 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:brightness-105 active:scale-[0.98] transition-all">
<span class="material-symbols-outlined">download</span>
                        Save to Gallery
                    </button>
</div>
</div>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenmainDashboard = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                        "success": "#34c759",
                        "warning": "#ffcc00",
                        "danger": "#ff3b30",
                        "accent-orange": "#ff9500"
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .glass-effect { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(10px); }
        .pulse-ring { border: 2px solid rgba(74, 143, 227, 0.3); border-radius: 50%; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen pb-24">
<!-- Header -->
<header class="flex items-center justify-between px-6 pt-6 pb-2">
<div class="flex items-center gap-3">
<div class="size-10 rounded-full border-2 border-primary/20 bg-cover bg-center" data-alt="User profile portrait smiling" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLajjCAcsYFnHLUlOEcdvXDanFtXdTzCr4Dp2mcSeVNXyuh_iMQ13_n5X1PmM0dNgZYam_WcOKYblZ-uVh9g_Z2JgLwo9uQc0TDh-yj522PheJPPmr7KUfv5S373GqA4x6goxDVyUpyNcO25H3mIl4g9MDr_WuU2jqVy_FMyMZmkvJyByED_QGvIhyXKIqoDnuzF3IDTmn3Op3FK8KLCKN3dEXIcU_jztEDA0tfabo5lP3oUAGvMfVqVfnljtU6Esfd2sqirsx_CM')"></div>
<div>
<p class="text-xs text-slate-500 font-medium">Good Morning,</p>
<h1 class="text-lg font-bold">Alex Johnson</h1>
</div>
</div>
<div class="relative">
<button class="size-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 shadow-sm">
<span class="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
</button>
<span class="absolute top-2 right-2 size-2.5 bg-danger rounded-full border-2 border-white dark:border-slate-800"></span>
</div>
</header>
<!-- Hero Health Score Section -->
<section class="px-6 py-6 text-center">
<div class="relative mx-auto size-56 flex items-center justify-center">
<!-- Pulse Rings -->
<div class="absolute inset-0 pulse-ring"></div>
<div class="absolute inset-4 pulse-ring scale-95 opacity-60"></div>
<div class="size-44 rounded-full bg-gradient-to-br from-primary/10 to-primary/30 flex flex-col items-center justify-center shadow-inner">
<span class="text-6xl font-extrabold text-primary">87</span>
<span class="text-xs font-semibold text-slate-500 uppercase tracking-widest">Score</span>
</div>
</div>
<div class="mt-4">
<h2 class="text-xl font-bold">Lung Health Score</h2>
<div class="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-success/10 text-success rounded-full text-sm font-bold">
<span class="size-2 bg-success rounded-full"></span>
                Good
            </div>
</div>
</section>
<!-- Main Content Area -->
<main class="px-6 space-y-5">
<!-- Active Alert Card -->
<div class="bg-gradient-to-r from-accent-orange to-[#ff7a00] p-4 rounded-xl text-white shadow-lg shadow-accent-orange/20">
<div class="flex items-start gap-3">
<span class="material-symbols-outlined">warning</span>
<div class="flex-1">
<h4 class="font-bold text-sm">High Pollution Alert</h4>
<p class="text-sm opacity-90 leading-snug mt-1">PM2.5 spike expected at 3:00 PM. Postpone outdoor exercise to the evening.</p>
</div>
</div>
<div class="flex gap-2 mt-4">
<button class="flex-1 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-colors">Dismiss</button>
<button class="flex-1 py-2 bg-white text-accent-orange rounded-lg text-xs font-bold transition-colors">View Details</button>
</div>
</div>
<!-- Air Quality Card -->
<div class="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex justify-between items-start">
<div>
<div class="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
<span class="material-symbols-outlined text-sm">location_on</span>
<span class="text-xs font-medium uppercase tracking-wide">Mumbai, Andheri</span>
</div>
<div class="flex items-center gap-3">
<span class="text-4xl font-extrabold text-slate-800 dark:text-slate-100">95</span>
<div class="bg-warning/10 px-2 py-1 rounded-lg">
<p class="text-[10px] font-bold text-warning uppercase">AQI • Moderate</p>
</div>
</div>
</div>
<div class="text-4xl">😐</div>
</div>
<div class="mt-4 p-3 bg-background-light dark:bg-slate-700/50 rounded-lg border-l-4 border-warning">
<p class="text-xs font-medium text-slate-600 dark:text-slate-300">Limit prolonged outdoor activity to minimize exposure.</p>
</div>
</div>
<!-- Today's Exposure Timeline -->
<div class="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<h3 class="text-sm font-bold mb-4">Today's Exposure</h3>
<div class="relative h-10 w-full flex items-center">
<!-- Timeline Bar -->
<div class="absolute h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden flex">
<div class="h-full bg-success w-1/4"></div>
<div class="h-full bg-warning w-1/6"></div>
<div class="h-full bg-primary w-1/3"></div>
<div class="h-full bg-success w-1/4"></div>
</div>
<!-- Timeline Icons -->
<div class="relative w-full flex justify-between px-2">
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">home</span>
<span class="text-[8px] font-bold text-slate-400">8 AM</span>
</div>
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">directions_car</span>
<span class="text-[8px] font-bold text-slate-400">10 AM</span>
</div>
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">work</span>
<span class="text-[8px] font-bold text-slate-400">2 PM</span>
</div>
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">home</span>
<span class="text-[8px] font-bold text-slate-400">6 PM</span>
</div>
</div>
</div>
</div>
<!-- Quick Stats Grid -->
<div class="grid grid-cols-2 gap-4">
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-danger text-sm">favorite</span>
<span class="text-xs font-semibold text-slate-500">Heart Rate</span>
</div>
<p class="text-xl font-bold">72 <span class="text-xs font-normal text-slate-400">bpm</span></p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-primary text-sm">water_drop</span>
<span class="text-xs font-semibold text-slate-500">SpO2</span>
</div>
<p class="text-xl font-bold">98 <span class="text-xs font-normal text-slate-400">%</span></p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-accent-orange text-sm">cloud</span>
<span class="text-xs font-semibold text-slate-500">Exposure</span>
</div>
<p class="text-lg font-bold">Moderate</p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-success text-sm">footprint</span>
<span class="text-xs font-semibold text-slate-500">Steps</span>
</div>
<p class="text-xl font-bold">5,432</p>
</div>
</div>
</main>
<!-- Floating Action Button -->
<button class="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center z-20">
<span class="material-symbols-outlined text-2xl">add</span>
</button>
<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 px-6 py-3 flex items-center justify-between z-10">
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined fill-1">home</span>
<span class="text-[10px] font-bold">Home</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">timeline</span>
<span class="text-[10px] font-medium">Timeline</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">notification_important</span>
<span class="text-[10px] font-medium">Alerts</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">insights</span>
<span class="text-[10px] font-medium">Insights</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-medium">Profile</span>
</a>
</nav>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenhistoricalTrendsTimeline = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Timeline</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        body {
            font-family: 'Manrope', sans-serif;
        }
        .chart-gradient {
            fill: url(#chart-fill);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
<div class="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-white dark:bg-slate-900 shadow-xl overflow-x-hidden">
<!-- Header -->
<div class="flex items-center bg-white dark:bg-slate-900 p-4 pb-2 justify-between sticky top-0 z-10">
<div class="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
<span class="material-symbols-outlined">arrow_back</span>
</div>
<h2 class="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">Lung Health Timeline</h2>
<div class="size-10"></div> <!-- Spacer for balance -->
</div>
<!-- Time Range Tabs -->
<div class="px-4 pb-3">
<div class="flex border-b border-slate-100 dark:border-slate-800 justify-between">
<a class="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-4 flex-1" href="#">
<p class="text-sm font-bold">Day</p>
</a>
<a class="flex flex-col items-center justify-center border-b-2 border-primary text-primary pb-3 pt-4 flex-1" href="#">
<p class="text-sm font-bold">Week</p>
</a>
<a class="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-4 flex-1" href="#">
<p class="text-sm font-bold">Month</p>
</a>
<a class="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-4 flex-1" href="#">
<p class="text-sm font-bold">Year</p>
</a>
</div>
</div>
<!-- Main Content Scroll Area -->
<div class="flex-1 overflow-y-auto pb-20">
<!-- Lung Health Score Section -->
<div class="px-4 py-4">
<div class="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl border border-slate-100 dark:border-slate-800">
<div class="flex justify-between items-start mb-4">
<div class="flex flex-col gap-1">
<p class="text-slate-500 text-sm font-medium">Average Health Score</p>
<div class="flex items-baseline gap-2">
<p class="text-3xl font-extrabold text-slate-900 dark:text-white">88</p>
<p class="text-emerald-500 text-sm font-bold">+5%</p>
</div>
</div>
<div class="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                            Stable
                        </div>
</div>
<!-- Area Chart -->
<div class="w-full h-40 relative mt-4">
<svg class="w-full h-full" preserveaspectratio="none" viewbox="0 0 400 150">
<defs>
<lineargradient id="chart-fill" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" style="stop-color:#4a8fe3;stop-opacity:0.3"></stop>
<stop offset="100%" style="stop-color:#4a8fe3;stop-opacity:0"></stop>
</lineargradient>
</defs>
<!-- Line Path -->
<path d="M0,120 Q50,110 80,60 T160,80 T240,40 T320,70 T400,30" fill="none" stroke="#4a8fe3" stroke-linecap="round" stroke-width="3"></path>
<!-- Fill Path -->
<path class="chart-gradient" d="M0,120 Q50,110 80,60 T160,80 T240,40 T320,70 T400,30 L400,150 L0,150 Z"></path>
</svg>
<div class="flex justify-between mt-2 px-1">
<span class="text-[10px] font-bold text-slate-400 uppercase">Mon</span>
<span class="text-[10px] font-bold text-slate-400 uppercase">Tue</span>
<span class="text-[10px] font-bold text-slate-400 uppercase">Wed</span>
<span class="text-[10px] font-bold text-slate-400 uppercase">Thu</span>
<span class="text-[10px] font-bold text-slate-400 uppercase">Fri</span>
<span class="text-[10px] font-bold text-slate-400 uppercase">Sat</span>
<span class="text-[10px] font-bold text-slate-400 uppercase">Sun</span>
</div>
</div>
</div>
</div>
<!-- Air Quality Exposure Bar Chart -->
<div class="px-4 py-2">
<h3 class="text-slate-900 dark:text-white text-lg font-bold mb-4">Air Quality Exposure</h3>
<div class="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-800">
<div class="flex items-end justify-between h-32 gap-2">
<!-- Bar 1 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-emerald-400 rounded-t-md" style="height: 40%;"></div>
<span class="text-[10px] text-slate-400 font-bold">M</span>
</div>
<!-- Bar 2 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-emerald-400 rounded-t-md" style="height: 35%;"></div>
<span class="text-[10px] text-slate-400 font-bold">T</span>
</div>
<!-- Bar 3 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-amber-400 rounded-t-md" style="height: 65%;"></div>
<span class="text-[10px] text-slate-400 font-bold">W</span>
</div>
<!-- Bar 4 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-orange-400 rounded-t-md" style="height: 85%;"></div>
<span class="text-[10px] text-slate-400 font-bold">T</span>
</div>
<!-- Bar 5 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-emerald-400 rounded-t-md" style="height: 30%;"></div>
<span class="text-[10px] text-slate-400 font-bold">F</span>
</div>
<!-- Bar 6 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-emerald-400 rounded-t-md" style="height: 45%;"></div>
<span class="text-[10px] text-slate-400 font-bold">S</span>
</div>
<!-- Bar 7 -->
<div class="flex-1 flex flex-col items-center gap-2">
<div class="w-full bg-amber-400 rounded-t-md" style="height: 55%;"></div>
<span class="text-[10px] text-slate-400 font-bold">S</span>
</div>
</div>
<div class="mt-4 flex items-center justify-between">
<p class="text-sm text-slate-500">Weekly Avg Exposure</p>
<p class="text-sm font-bold text-orange-500">Moderate (AQI 72)</p>
</div>
</div>
</div>
<!-- Historical Highlights -->
<div class="px-4 py-6">
<h3 class="text-slate-900 dark:text-white text-lg font-bold mb-4">Historical Highlights</h3>
<div class="flex flex-col gap-3">
<!-- Highlight 1 -->
<div class="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
<div class="size-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
<span class="material-symbols-outlined">eco</span>
</div>
<div class="flex-1">
<p class="text-slate-900 dark:text-white font-bold text-sm">Best Day: Oct 12</p>
<p class="text-slate-500 text-xs">Score: 92 (Optimal Lung Function)</p>
</div>
<span class="material-symbols-outlined text-slate-300">chevron_right</span>
</div>
<!-- Highlight 2 -->
<div class="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
<div class="size-12 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600">
<span class="material-symbols-outlined">warning</span>
</div>
<div class="flex-1">
<p class="text-slate-900 dark:text-white font-bold text-sm">Highest Exposure: Oct 15</p>
<p class="text-slate-500 text-xs">Mumbai Central (AQI 184)</p>
</div>
<span class="material-symbols-outlined text-slate-300">chevron_right</span>
</div>
<!-- Highlight 3 -->
<div class="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
<div class="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">assignment</span>
</div>
<div class="flex-1">
<p class="text-slate-900 dark:text-white font-bold text-sm">Symptom Log</p>
<p class="text-slate-500 text-xs">2 entries (Light Cough reported)</p>
</div>
<span class="material-symbols-outlined text-slate-300">chevron_right</span>
</div>
</div>
</div>
</div>
<!-- Bottom Navigation Bar -->
<div class="fixed bottom-0 left-0 right-0 max-w-md mx-auto flex gap-2 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pb-4 pt-2 shadow-lg">
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined">grid_view</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Home</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-primary" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined font-bold">timeline</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Timeline</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined">lightbulb</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Insights</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined">person</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Profile</p>
</a>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenlogSymptom = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              colors: {
                "primary": "#4a8fe3",
                "background-light": "#f6f7f8",
                "background-dark": "#121820",
              },
              fontFamily: {
                "display": ["Manrope", "sans-serif"]
              },
              borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
            },
          },
        }
    </script>
<title>Log Symptom - Lung Health</title>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
<div class="max-w-md mx-auto bg-white dark:bg-slate-900 min-h-screen flex flex-col shadow-xl">
<!-- Header / TopAppBar -->
<header class="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
<button class="text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-full transition-colors">
<span class="material-symbols-outlined block text-2xl">close</span>
</button>
<h1 class="text-lg font-bold tracking-tight">Log Symptom</h1>
<div class="w-10"></div> <!-- Spacer for centering -->
</header>
<main class="flex-1 overflow-y-auto p-4 space-y-8">
<!-- Hero Title -->
<section>
<h2 class="text-2xl font-extrabold tracking-tight mb-1">How are you feeling?</h2>
<p class="text-slate-500 dark:text-slate-400 text-sm">Select any symptoms you are experiencing right now.</p>
</section>
<!-- Symptom Chips -->
<section class="flex flex-wrap gap-2">
<button class="flex items-center justify-center px-4 py-2 rounded-full bg-primary/10 text-primary border-2 border-primary/20 font-semibold text-sm transition-all hover:bg-primary/20">
                    Shortness of Breath
                </button>
<button class="flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-transparent font-medium text-sm transition-all hover:border-slate-200">
                    Coughing
                </button>
<button class="flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-transparent font-medium text-sm transition-all hover:border-slate-200">
                    Chest Pain
                </button>
<button class="flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-transparent font-medium text-sm transition-all hover:border-slate-200">
                    Wheezing
                </button>
<button class="flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-2 border-transparent font-medium text-sm transition-all hover:border-slate-200">
                    Fatigue
                </button>
<button class="flex items-center justify-center px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 border-2 border-dashed border-slate-200 dark:border-slate-700 font-medium text-sm">
<span class="material-symbols-outlined text-sm mr-1">add</span> Other
                </button>
</section>
<!-- Severity Slider Section -->
<section class="space-y-4">
<div class="flex justify-between items-end">
<h3 class="text-lg font-bold tracking-tight">Severity</h3>
<span class="text-primary font-bold text-sm bg-primary/10 px-2 py-0.5 rounded">Moderate</span>
</div>
<div class="relative pt-6 pb-2">
<input class="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary" max="100" min="1" type="range" value="45"/>
<div class="flex justify-between mt-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
<span>Mild</span>
<span>Severe</span>
</div>
</div>
</section>
<!-- Notes / Triggers Section -->
<section class="space-y-3">
<label class="text-lg font-bold tracking-tight block" for="notes">Notes or Triggers</label>
<textarea class="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:border-primary focus:ring-primary dark:text-slate-200 placeholder:text-slate-400 text-sm p-4 transition-all" id="notes" placeholder="e.g. Occurred after climbing stairs, or contact with dust..." rows="4"></textarea>
</section>
<!-- Context Card (Visual Asset) -->
<section class="rounded-xl overflow-hidden relative h-32 flex items-center p-6 bg-primary/5">
<div class="z-10 relative">
<h4 class="font-bold text-slate-800 dark:text-slate-100">Daily Trend</h4>
<p class="text-xs text-slate-500 dark:text-slate-400 max-w-[180px]">Logging helps your doctor understand your progress.</p>
</div>
<div class="absolute right-0 top-0 h-full w-1/2 opacity-20 dark:opacity-30">
<div class="h-full w-full bg-gradient-to-l from-primary to-transparent"></div>
<span class="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-7xl text-primary">pulmonology</span>
</div>
</section>
</main>
<!-- Bottom Action Bar -->
<footer class="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
<button class="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-xl">check_circle</span>
                Save Log
            </button>
<p class="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-[0.2em] font-bold">Data is encrypted and private</p>
</footer>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenmainDashboardWithLogFab = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                        "success": "#34c759",
                        "warning": "#ffcc00",
                        "danger": "#ff3b30",
                        "accent-orange": "#ff9500"
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .glass-effect { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(10px); }
        .pulse-ring { border: 2px solid rgba(74, 143, 227, 0.3); border-radius: 50%; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen pb-24">
<!-- Header -->
<header class="flex items-center justify-between px-6 pt-6 pb-2">
<div class="flex items-center gap-3">
<div class="size-10 rounded-full border-2 border-primary/20 bg-cover bg-center" data-alt="User profile portrait smiling" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLajjCAcsYFnHLUlOEcdvXDanFtXdTzCr4Dp2mcSeVNXyuh_iMQ13_n5X1PmM0dNgZYam_WcOKYblZ-uVh9g_Z2JgLwo9uQc0TDh-yj522PheJPPmr7KUfv5S373GqA4x6goxDVyUpyNcO25H3mIl4g9MDr_WuU2jqVy_FMyMZmkvJyByED_QGvIhyXKIqoDnuzF3IDTmn3Op3FK8KLCKN3dEXIcU_jztEDA0tfabo5lP3oUAGvMfVqVfnljtU6Esfd2sqirsx_CM')"></div>
<div>
<p class="text-xs text-slate-500 font-medium">Good Morning,</p>
<h1 class="text-lg font-bold">Alex Johnson</h1>
</div>
</div>
<div class="relative">
<button class="size-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 shadow-sm">
<span class="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
</button>
<span class="absolute top-2 right-2 size-2.5 bg-danger rounded-full border-2 border-white dark:border-slate-800"></span>
</div>
</header>
<!-- Hero Health Score Section -->
<section class="px-6 py-6 text-center">
<div class="relative mx-auto size-56 flex items-center justify-center">
<!-- Pulse Rings -->
<div class="absolute inset-0 pulse-ring"></div>
<div class="absolute inset-4 pulse-ring scale-95 opacity-60"></div>
<div class="size-44 rounded-full bg-gradient-to-br from-primary/10 to-primary/30 flex flex-col items-center justify-center shadow-inner">
<span class="text-6xl font-extrabold text-primary">87</span>
<span class="text-xs font-semibold text-slate-500 uppercase tracking-widest">Score</span>
</div>
</div>
<div class="mt-4">
<h2 class="text-xl font-bold">Lung Health Score</h2>
<div class="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-success/10 text-success rounded-full text-sm font-bold">
<span class="size-2 bg-success rounded-full"></span>
                Good
            </div>
</div>
</section>
<!-- Main Content Area -->
<main class="px-6 space-y-5">
<!-- Active Alert Card -->
<div class="bg-gradient-to-r from-accent-orange to-[#ff7a00] p-4 rounded-xl text-white shadow-lg shadow-accent-orange/20">
<div class="flex items-start gap-3">
<span class="material-symbols-outlined">warning</span>
<div class="flex-1">
<h4 class="font-bold text-sm">High Pollution Alert</h4>
<p class="text-sm opacity-90 leading-snug mt-1">PM2.5 spike expected at 3:00 PM. Postpone outdoor exercise to the evening.</p>
</div>
</div>
<div class="flex gap-2 mt-4">
<button class="flex-1 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-colors">Dismiss</button>
<button class="flex-1 py-2 bg-white text-accent-orange rounded-lg text-xs font-bold transition-colors">View Details</button>
</div>
</div>
<!-- Air Quality Card -->
<div class="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex justify-between items-start">
<div>
<div class="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
<span class="material-symbols-outlined text-sm">location_on</span>
<span class="text-xs font-medium uppercase tracking-wide">Mumbai, Andheri</span>
</div>
<div class="flex items-center gap-3">
<span class="text-4xl font-extrabold text-slate-800 dark:text-slate-100">95</span>
<div class="bg-warning/10 px-2 py-1 rounded-lg">
<p class="text-[10px] font-bold text-warning uppercase">AQI • Moderate</p>
</div>
</div>
</div>
<div class="text-4xl">😐</div>
</div>
<div class="mt-4 p-3 bg-background-light dark:bg-slate-700/50 rounded-lg border-l-4 border-warning">
<p class="text-xs font-medium text-slate-600 dark:text-slate-300">Limit prolonged outdoor activity to minimize exposure.</p>
</div>
</div>
<!-- Today's Exposure Timeline -->
<div class="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<h3 class="text-sm font-bold mb-4">Today's Exposure</h3>
<div class="relative h-10 w-full flex items-center">
<!-- Timeline Bar -->
<div class="absolute h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden flex">
<div class="h-full bg-success w-1/4"></div>
<div class="h-full bg-warning w-1/6"></div>
<div class="h-full bg-primary w-1/3"></div>
<div class="h-full bg-success w-1/4"></div>
</div>
<!-- Timeline Icons -->
<div class="relative w-full flex justify-between px-2">
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">home</span>
<span class="text-[8px] font-bold text-slate-400">8 AM</span>
</div>
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">directions_car</span>
<span class="text-[8px] font-bold text-slate-400">10 AM</span>
</div>
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">work</span>
<span class="text-[8px] font-bold text-slate-400">2 PM</span>
</div>
<div class="flex flex-col items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-slate-400">home</span>
<span class="text-[8px] font-bold text-slate-400">6 PM</span>
</div>
</div>
</div>
</div>
<!-- Quick Stats Grid -->
<div class="grid grid-cols-2 gap-4">
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-danger text-sm">favorite</span>
<span class="text-xs font-semibold text-slate-500">Heart Rate</span>
</div>
<p class="text-xl font-bold">72 <span class="text-xs font-normal text-slate-400">bpm</span></p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-primary text-sm">water_drop</span>
<span class="text-xs font-semibold text-slate-500">SpO2</span>
</div>
<p class="text-xl font-bold">98 <span class="text-xs font-normal text-slate-400">%</span></p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-accent-orange text-sm">cloud</span>
<span class="text-xs font-semibold text-slate-500">Exposure</span>
</div>
<p class="text-lg font-bold">Moderate</p>
</div>
<div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2">
<span class="material-symbols-outlined text-success text-sm">footprint</span>
<span class="text-xs font-semibold text-slate-500">Steps</span>
</div>
<p class="text-xl font-bold">5,432</p>
</div>
</div>
</main>
<!-- Floating Action Button -->
<button aria-label="Log Symptom" class="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center z-20" title="Log Symptom">
<span class="material-symbols-outlined text-2xl">add</span>
</button>
<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 px-6 py-3 flex items-center justify-between z-10">
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined fill-1">home</span>
<span class="text-[10px] font-bold">Home</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">timeline</span>
<span class="text-[10px] font-medium">Timeline</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">notification_important</span>
<span class="text-[10px] font-medium">Alerts</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">insights</span>
<span class="text-[10px] font-medium">Insights</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-medium">Profile</span>
</a>
</nav>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenlogSuccessConfirmation = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                        "success": "#22c55e",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<title>Log Saved - LungGuard AI</title>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display antialiased text-slate-900 dark:text-slate-100">
<div class="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-white dark:bg-background-dark shadow-xl">
<!-- Header -->
<div class="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between">
<div class="text-slate-900 dark:text-slate-100 flex size-12 shrink-0 items-center cursor-pointer">
<span class="material-symbols-outlined text-2xl">arrow_back</span>
</div>
<h2 class="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Success</h2>
</div>
<!-- Main Content -->
<div class="flex-1 flex flex-col items-center px-6 pt-10 pb-8 text-center">
<!-- Success Icon Section -->
<div class="mb-8">
<div class="relative flex items-center justify-center w-24 h-24 bg-success/10 rounded-full">
<div class="flex items-center justify-center w-16 h-16 bg-success rounded-full shadow-lg shadow-success/20">
<span class="material-symbols-outlined text-white text-5xl font-bold">check</span>
</div>
</div>
</div>
<!-- Title & Subtitle -->
<h1 class="text-slate-900 dark:text-slate-100 text-[28px] font-extrabold leading-tight mb-3">
                Log Saved Successfully
            </h1>
<p class="text-slate-600 dark:text-slate-400 text-base font-normal leading-relaxed mb-8">
                Your symptoms and triggers have been recorded to help track your lung health trends.
            </p>
<!-- Summary Card -->
<div class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl p-5 mb-10 text-left">
<h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Summary Recap</h3>
<div class="space-y-4">
<div class="flex items-center gap-3">
<div class="flex size-8 items-center justify-center bg-primary/10 rounded-lg text-primary">
<span class="material-symbols-outlined text-xl">pulmonology</span>
</div>
<div>
<p class="text-xs text-slate-500 dark:text-slate-400">Symptom</p>
<p class="text-sm font-semibold text-slate-900 dark:text-slate-100">Shortness of Breath</p>
</div>
</div>
<div class="flex items-center gap-3">
<div class="flex size-8 items-center justify-center bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
<span class="material-symbols-outlined text-xl">warning</span>
</div>
<div>
<p class="text-xs text-slate-500 dark:text-slate-400">Severity</p>
<p class="text-sm font-semibold text-slate-900 dark:text-slate-100">Moderate</p>
</div>
</div>
<div class="flex items-center gap-3">
<div class="flex size-8 items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400">
<span class="material-symbols-outlined text-xl">schedule</span>
</div>
<div>
<p class="text-xs text-slate-500 dark:text-slate-400">Time</p>
<p class="text-sm font-semibold text-slate-900 dark:text-slate-100">Just now</p>
</div>
</div>
</div>
</div>
<!-- Action Buttons -->
<div class="w-full space-y-3">
<button class="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:bg-primary/90 transition-colors">
                    Back to Dashboard
                </button>
<button class="w-full py-4 bg-transparent border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    View Timeline
                </button>
</div>
</div>
<!-- Illustration Placeholders -->
<div class="px-6 pb-8">
<div class="w-full h-32 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/5 flex items-center justify-center overflow-hidden">
<div class="relative w-full h-full opacity-40">
<img alt="Abstract blue and green health data wave patterns" class="w-full h-full object-cover" data-alt="Abstract blue and green health data wave patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWxnM7mXc6qmjwIq8tkIsivuuNPirjL8UeaZdjrVrv9UXKMq-dFINScCQMS2Mn6XAaIoKCYc8l17F5ALbyXNuZ_Lsl-ewavR8ljCRH7Pn9wECyniYuLdS3tfPnfZ0qHOiYC0-WdrlftgLOP8-ONUl2Fj5VPqX321oSyrGtWNG4FlXmX_vNir6beV-dfTlaLiLwUcosLfCptXIPCQvxzlZdm6GClX8sXN-57mo87KuvDSSDf03Pr9utyFR-WtW9xOdcy8gVDtIe9AU"/>
</div>
</div>
</div>
<!-- Bottom Navigation Bar -->
<div class="flex gap-2 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-background-dark px-4 pb-6 pt-3">
<a class="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined">home</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Home</p>
</a>
<a class="flex flex-1 flex-col items-center justify-end gap-1 text-primary" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">description</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Logs</p>
</a>
<a class="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined">monitoring</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Trends</p>
</a>
<a class="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" href="#">
<div class="flex h-8 items-center justify-center">
<span class="material-symbols-outlined">person</span>
</div>
<p class="text-[10px] font-bold uppercase tracking-wider">Profile</p>
</a>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenhealthInsights = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Insights</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope"]
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen pb-24">
<!-- Header -->
<header class="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
<h1 class="text-xl font-bold tracking-tight">Health Insights</h1>
<button class="p-2 rounded-full hover:bg-primary/10 transition-colors">
<span class="material-symbols-outlined text-slate-500">info</span>
</button>
</header>
<main class="px-4 space-y-6">
<!-- Correlation Card -->
<section class="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
<div class="flex justify-between items-start mb-4">
<div>
<h2 class="text-lg font-bold">Air Quality vs. Symptoms</h2>
<p class="text-sm text-slate-500">Last 30 Days Correlation</p>
</div>
<span class="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">-15% Symptoms</span>
</div>
<div class="h-48 w-full relative">
<!-- Mock Chart SVG -->
<svg class="w-full h-full overflow-visible" viewbox="0 0 400 150">
<defs>
<lineargradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stop-color="#4a8fe3" stop-opacity="0.3"></stop>
<stop offset="100%" stop-color="#4a8fe3" stop-opacity="0"></stop>
</lineargradient>
</defs>
<!-- Area -->
<path d="M0,120 Q50,80 100,100 T200,40 T300,90 T400,20 L400,150 L0,150 Z" fill="url(#chartGradient)"></path>
<!-- AQI Line -->
<path d="M0,120 Q50,80 100,100 T200,40 T300,90 T400,20" fill="none" stroke="#4a8fe3" stroke-linecap="round" stroke-width="3"></path>
<!-- Symptoms Line (Dashed) -->
<path d="M0,140 Q50,110 100,130 T200,90 T300,120 T400,70" fill="none" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="2"></path>
</svg>
<div class="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
<span>Day 1</span>
<span>Day 10</span>
<span>Day 20</span>
<span>Day 30</span>
</div>
</div>
<div class="flex gap-4 mt-4 text-xs font-medium">
<div class="flex items-center gap-1.5">
<span class="w-3 h-3 rounded-full bg-primary"></span>
<span>Avg AQI</span>
</div>
<div class="flex items-center gap-1.5">
<span class="w-3 h-3 rounded-full bg-slate-300"></span>
<span>Symptom Frequency</span>
</div>
</div>
</section>
<!-- Key Insight Card -->
<section class="bg-primary text-white rounded-xl p-5 shadow-lg relative overflow-hidden">
<div class="relative z-10 flex items-center gap-4">
<div class="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
<span class="material-symbols-outlined text-white text-3xl">psychology</span>
</div>
<div>
<p class="text-primary-50/80 text-xs font-bold uppercase tracking-wider mb-1">AI Analysis Insight</p>
<p class="text-lg font-semibold leading-tight">You report 40% fewer symptoms on days with AQI below 50.</p>
</div>
</div>
<div class="absolute -right-8 -bottom-8 opacity-10">
<span class="material-symbols-outlined text-[120px]">temp_preferences_eco</span>
</div>
</section>
<!-- Exposure Breakdown -->
<section class="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
<h2 class="text-base font-bold mb-4">Exposure by Location</h2>
<div class="space-y-4">
<div class="space-y-1">
<div class="flex justify-between text-sm">
<span class="font-medium">Home</span>
<span class="text-slate-500">12h (Good)</span>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
<div class="bg-emerald-500 h-full w-[65%] rounded-full"></div>
</div>
</div>
<div class="space-y-1">
<div class="flex justify-between text-sm">
<span class="font-medium">Work</span>
<span class="text-slate-500">8h (Moderate)</span>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
<div class="bg-amber-400 h-full w-[45%] rounded-full"></div>
</div>
</div>
<div class="space-y-1">
<div class="flex justify-between text-sm">
<span class="font-medium">Commute</span>
<span class="text-slate-500">2h (Unhealthy)</span>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
<div class="bg-rose-500 h-full w-[20%] rounded-full"></div>
</div>
</div>
<div class="space-y-1">
<div class="flex justify-between text-sm">
<span class="font-medium">Outdoors</span>
<span class="text-slate-500">2h (Good)</span>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
<div class="bg-emerald-500 h-full w-[15%] rounded-full"></div>
</div>
</div>
</div>
</section>
<!-- Personalized Recommendations -->
<section class="space-y-4">
<h2 class="text-lg font-bold">Personalized Tips</h2>
<div class="grid grid-cols-1 gap-3">
<div class="flex items-start gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
<div class="bg-amber-50 dark:bg-amber-900/30 p-2 rounded-lg text-amber-600 dark:text-amber-400">
<span class="material-symbols-outlined">wb_sunny</span>
</div>
<div>
<p class="font-bold text-sm">Best time for outdoor exercise</p>
<p class="text-sm text-slate-500">AQI is lowest today around 7:00 AM. Ideal for your morning run.</p>
</div>
</div>
<div class="flex items-start gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
<div class="bg-primary/10 p-2 rounded-lg text-primary">
<span class="material-symbols-outlined">air_purifier_gen</span>
</div>
<div>
<p class="font-bold text-sm">Action Required</p>
<p class="text-sm text-slate-500">Consider using an air purifier today due to high PM2.5 levels in your area.</p>
</div>
</div>
</div>
</section>
<!-- Community Comparison -->
<section class="bg-slate-900 text-white rounded-xl p-5 overflow-hidden relative">
<div class="relative z-10">
<h2 class="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Community Comparison</h2>
<div class="flex items-end gap-2 mb-2">
<span class="text-4xl font-extrabold text-primary">84</span>
<span class="text-slate-400 text-sm mb-1">Your Health Score</span>
</div>
<div class="flex items-center gap-2 text-sm text-emerald-400">
<span class="material-symbols-outlined text-sm">trending_up</span>
<span>12% higher than your neighbors in Seattle</span>
</div>
</div>
<!-- Decorative Map Background Fragment -->
<div class="absolute top-0 right-0 w-32 h-full opacity-20 pointer-events-none" data-alt="Abstract map pattern decorative background" data-location="Seattle" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBfohZCvwOhQLDgwsd_N2XXfgGBCdbOcElYuwx7Cwmht-zp9pFwCfhygEb0wvRgaziBOiwzB8HiRlXbEwj987AgmEQHHA5MZKa7sYBhkb-zJlkGvvz7xn3Za94Yqj5IvFSKJblbvFQ_fdzwwwzCLPaABqDVLaudkh-sgtgnmZBfHLi1XKf_nqYuCwxAFzt0qsE6J6Jriy_7nFU_51m0STyFG1MO5xKJEGuzO_IfXMyq89kXZbszqT5t0C_c88ejA43-8ANGsuGNG5s");'></div>
</section>
</main>
<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 pb-6 pt-3 flex justify-between items-center z-20">
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">home</span>
<span class="text-[10px] font-bold">HOME</span>
</a>
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined fill-1">insights</span>
<span class="text-[10px] font-bold">INSIGHTS</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">monitoring</span>
<span class="text-[10px] font-bold">TRACKER</span>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400" href="#">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-bold">PROFILE</span>
</a>
</nav>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenexposureReportDetails = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Exposure Report</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope"]
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24 }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased">
<div class="max-w-md mx-auto bg-white dark:bg-background-dark min-h-screen flex flex-col shadow-2xl relative">
<!-- Header -->
<header class="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
<div class="flex items-center p-4 justify-between">
<div class="flex items-center gap-3">
<button class="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-700 dark:text-slate-300">arrow_back</span>
</button>
<h1 class="text-xl font-bold tracking-tight">Exposure Report</h1>
</div>
<button class="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-700 dark:text-slate-300">share</span>
</button>
</div>
<!-- Time Filter Tabs -->
<div class="flex px-4">
<button class="flex-1 py-3 text-sm font-bold border-b-2 border-primary text-primary">Today</button>
<button class="flex-1 py-3 text-sm font-bold border-b-2 border-transparent text-slate-500 dark:text-slate-400">Last 7 Days</button>
<button class="flex-1 py-3 text-sm font-bold border-b-2 border-transparent text-slate-500 dark:text-slate-400">Last 30 Days</button>
</div>
</header>
<main class="flex-1 overflow-y-auto pb-24">
<!-- Summary Dashboard -->
<section class="p-4 grid grid-cols-2 gap-4">
<div class="bg-primary/5 dark:bg-primary/10 rounded-xl p-5 border border-primary/10">
<p class="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Total Exposure</p>
<div class="flex items-baseline gap-1">
<span class="text-3xl font-extrabold text-slate-900 dark:text-white leading-none">24</span>
<span class="text-sm font-bold text-slate-500">h</span>
</div>
<p class="text-xs mt-2 text-green-600 font-medium flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]">check_circle</span> Within limits
                    </p>
</div>
<div class="bg-primary/5 dark:bg-primary/10 rounded-xl p-5 border border-primary/10">
<p class="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Average AQI</p>
<div class="flex items-baseline gap-1">
<span class="text-3xl font-extrabold text-slate-900 dark:text-white leading-none">68</span>
</div>
<p class="text-xs mt-2 text-primary font-bold px-2 py-0.5 bg-primary/20 rounded-full inline-block">Good</p>
</div>
</section>
<!-- Location Breakdown -->
<section class="px-4 py-2">
<h2 class="text-lg font-bold mb-4 flex items-center gap-2">
<span class="material-symbols-outlined text-primary">location_on</span>
                    Location Breakdown
                </h2>
<div class="space-y-4">
<!-- Home Card -->
<div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
<div class="flex justify-between items-start mb-3">
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Home</h3>
<p class="text-xs text-slate-500 font-medium">12h 30m total</p>
</div>
<div class="text-right">
<span class="text-lg font-extrabold text-green-500">42</span>
<p class="text-[10px] font-bold uppercase text-green-500">Good</p>
</div>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mb-4 overflow-hidden">
<div class="bg-green-500 h-full rounded-full w-[85%]"></div>
</div>
<div class="h-10 w-full bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg flex items-end px-2 gap-1 overflow-hidden" data-alt="Mini sparkline showing low stable AQI levels at home">
<div class="flex-1 bg-green-400/40 h-[40%] rounded-t-sm"></div>
<div class="flex-1 bg-green-400/40 h-[35%] rounded-t-sm"></div>
<div class="flex-1 bg-green-400/40 h-[45%] rounded-t-sm"></div>
<div class="flex-1 bg-green-400/40 h-[30%] rounded-t-sm"></div>
<div class="flex-1 bg-green-400/40 h-[38%] rounded-t-sm"></div>
<div class="flex-1 bg-green-400/40 h-[42%] rounded-t-sm"></div>
</div>
</div>
<!-- Work Card -->
<div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
<div class="flex justify-between items-start mb-3">
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Work</h3>
<p class="text-xs text-slate-500 font-medium">8h 15m total</p>
</div>
<div class="text-right">
<span class="text-lg font-extrabold text-amber-500">78</span>
<p class="text-[10px] font-bold uppercase text-amber-500">Moderate</p>
</div>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mb-4 overflow-hidden">
<div class="bg-amber-500 h-full rounded-full w-[60%]"></div>
</div>
<div class="h-10 w-full bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-lg flex items-end px-2 gap-1 overflow-hidden" data-alt="Mini sparkline showing moderate AQI fluctuations at work">
<div class="flex-1 bg-amber-400/40 h-[50%] rounded-t-sm"></div>
<div class="flex-1 bg-amber-400/40 h-[55%] rounded-t-sm"></div>
<div class="flex-1 bg-amber-400/40 h-[70%] rounded-t-sm"></div>
<div class="flex-1 bg-amber-400/40 h-[65%] rounded-t-sm"></div>
<div class="flex-1 bg-amber-400/40 h-[60%] rounded-t-sm"></div>
</div>
</div>
<!-- Commute Card -->
<div class="bg-white dark:bg-slate-900 border-2 border-orange-200 dark:border-orange-900/40 rounded-xl p-4 shadow-sm bg-orange-50/20">
<div class="flex justify-between items-start mb-3">
<div>
<h3 class="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                                    Commute
                                    <span class="material-symbols-outlined text-orange-500 text-sm">warning</span>
</h3>
<p class="text-xs text-slate-500 font-medium">1h 45m total</p>
</div>
<div class="text-right">
<span class="text-lg font-extrabold text-orange-600">142</span>
<p class="text-[10px] font-bold uppercase text-orange-600">Unhealthy</p>
</div>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mb-4 overflow-hidden">
<div class="bg-orange-600 h-full rounded-full w-[95%]"></div>
</div>
<div class="h-12 w-full bg-orange-100/50 dark:bg-orange-900/20 rounded-lg flex items-end px-2 gap-1 overflow-hidden mb-4" data-alt="Mini sparkline showing sharp spikes in AQI during commute">
<div class="flex-1 bg-orange-500/60 h-[40%] rounded-t-sm"></div>
<div class="flex-1 bg-orange-500/60 h-[80%] rounded-t-sm"></div>
<div class="flex-1 bg-orange-500/60 h-[95%] rounded-t-sm"></div>
<div class="flex-1 bg-orange-500/60 h-[70%] rounded-t-sm"></div>
<div class="flex-1 bg-orange-500/60 h-[45%] rounded-t-sm"></div>
</div>
<button class="w-full py-2 bg-white dark:bg-slate-800 border border-orange-200 dark:border-orange-900 text-orange-700 dark:text-orange-400 rounded-lg text-sm font-bold flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-sm">map</span>
                            View Route Map
                        </button>
</div>
<!-- Gym Card -->
<div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
<div class="flex justify-between items-start mb-2">
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Gym</h3>
<p class="text-xs text-slate-500 font-medium">1h 10m total</p>
</div>
<div class="text-right">
<span class="text-lg font-extrabold text-amber-500">55</span>
<p class="text-[10px] font-bold uppercase text-amber-500">Moderate</p>
</div>
</div>
<div class="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
<div class="bg-amber-400 h-full rounded-full w-[40%]"></div>
</div>
</div>
</div>
</section>
<!-- Insights Section -->
<section class="p-4 mt-2">
<div class="bg-slate-900 dark:bg-primary/20 text-white rounded-2xl p-6 relative overflow-hidden">
<div class="relative z-10">
<div class="flex items-center gap-2 mb-3">
<span class="material-symbols-outlined text-primary">lightbulb</span>
<h3 class="font-bold text-lg">LungGuard Insight</h3>
</div>
<p class="text-slate-300 dark:text-slate-200 leading-relaxed">
                            Peak exposure occurred during your <span class="text-primary font-bold">evening commute</span> (5:30 PM - 6:30 PM). 
                            Consider using a high-efficiency cabin filter or adjusting your route.
                        </p>
</div>
<div class="absolute -right-8 -bottom-8 opacity-10">
<span class="material-symbols-outlined text-[120px]">air</span>
</div>
</div>
</section>
</main>
<!-- Bottom Navigation Bar -->
<nav class="fixed bottom-0 left-0 right-0 max-w-md mx-auto border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pb-6 pt-2 z-40">
<div class="flex justify-between items-center">
<a class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 transition-colors" href="#">
<span class="material-symbols-outlined">home</span>
<p class="text-[10px] font-bold">Home</p>
</a>
<a class="flex flex-col items-center gap-1 text-primary transition-colors" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">assessment</span>
<p class="text-[10px] font-bold">Report</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 transition-colors" href="#">
<span class="material-symbols-outlined">map</span>
<p class="text-[10px] font-bold">Map</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 transition-colors" href="#">
<span class="material-symbols-outlined">psychology</span>
<p class="text-[10px] font-bold">Insights</p>
</a>
<a class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 transition-colors" href="#">
<span class="material-symbols-outlined">person</span>
<p class="text-[10px] font-bold">Profile</p>
</a>
</div>
</nav>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreencommuteMapView = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>LungGuard AI - Route Exposure</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                    },
                    fontFamily: {
                        "display": ["Manrope"]
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        body { font-family: 'Manrope', sans-serif; }
        .map-gradient {
            background: radial-gradient(circle at 50% 50%, #e2e8f0 0%, #f1f5f9 100%);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
<div class="relative flex h-screen w-full flex-col overflow-hidden">
<!-- Top Bar -->
<div class="flex items-center bg-white dark:bg-slate-900 px-4 py-3 justify-between border-b border-slate-200 dark:border-slate-800 z-10">
<div class="flex items-center gap-3">
<button class="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-700 dark:text-slate-300">arrow_back</span>
</button>
<h1 class="text-lg font-bold leading-tight tracking-tight">Route Exposure</h1>
</div>
<div class="flex gap-2">
<button class="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-700 dark:text-slate-300">search</span>
</button>
<button class="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-700 dark:text-slate-300">settings</span>
</button>
</div>
</div>
<!-- Main Map Area -->
<div class="relative flex-1 bg-slate-100 dark:bg-slate-950 overflow-hidden">
<!-- Mock Map Background -->
<div class="absolute inset-0 map-gradient" data-location="San Francisco Downtown" style="">
<!-- Decorative Map Lines (Mocking a map) -->
<svg class="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
<path d="M0,100 L800,100 M200,0 L200,800 M400,0 L400,800 M0,300 L800,300 M0,500 L800,500" fill="none" stroke="#cbd5e1" stroke-width="2"></path>
</svg>
<!-- Commute Route Line -->
<svg class="absolute inset-0 w-full h-full" preserveaspectratio="none" viewbox="0 0 400 600">
<!-- Green Segment (Start) -->
<path d="M100,500 L120,420" fill="none" stroke="#22c55e" stroke-linecap="round" stroke-width="6"></path>
<!-- Yellow Segment -->
<path d="M120,420 L180,350" fill="none" stroke="#eab308" stroke-linecap="round" stroke-width="6"></path>
<!-- Orange Segment (Hotspot) -->
<path d="M180,350 L250,220" fill="none" stroke="#f97316" stroke-linecap="round" stroke-width="6"></path>
<!-- Green Segment (End) -->
<path d="M250,220 L300,100" fill="none" stroke="#22c55e" stroke-linecap="round" stroke-width="6"></path>
</svg>
<!-- Map Markers & Info Cards -->
<!-- Home Marker -->
<div class="absolute bottom-[100px] left-[60px] flex flex-col items-center">
<div class="bg-white dark:bg-slate-800 px-3 py-1 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 mb-2">
<p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Home</p>
</div>
<div class="size-4 bg-primary rounded-full border-2 border-white"></div>
</div>
<!-- Office Marker -->
<div class="absolute top-[80px] left-[280px] flex flex-col items-center">
<div class="bg-white dark:bg-slate-800 px-3 py-1 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 mb-2">
<p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Office</p>
</div>
<div class="size-4 bg-primary rounded-full border-2 border-white"></div>
</div>
<!-- Hotspot Indicator -->
<div class="absolute top-[280px] left-[200px] flex items-center justify-center">
<div class="absolute size-10 bg-red-500/30 rounded-full animate-ping"></div>
<div class="relative size-6 bg-red-600 rounded-full border-2 border-white flex items-center justify-center shadow-lg">
<span class="material-symbols-outlined text-white text-[16px]">warning</span>
</div>
</div>
<!-- Current Location Marker -->
<div class="absolute top-[380px] left-[140px] flex items-center justify-center">
<div class="size-8 bg-blue-500/20 rounded-full flex items-center justify-center">
<div class="size-4 bg-blue-600 rounded-full border-2 border-white shadow-md"></div>
</div>
</div>
</div>
<!-- Floating Search/Controls -->
<div class="absolute top-4 left-4 right-4 flex flex-col gap-3">
<div class="flex w-full items-stretch rounded-xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 h-12">
<div class="flex items-center pl-4 text-slate-400">
<span class="material-symbols-outlined">search</span>
</div>
<input class="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium" placeholder="Search for a location" readonly="" value="Work Commute"/>
</div>
</div>
<!-- Map Controls -->
<div class="absolute right-4 bottom-72 flex flex-col gap-2">
<button class="flex size-10 items-center justify-center rounded-xl bg-white dark:bg-slate-900 shadow-lg text-slate-700 dark:text-slate-300">
<span class="material-symbols-outlined">add</span>
</button>
<button class="flex size-10 items-center justify-center rounded-xl bg-white dark:bg-slate-900 shadow-lg text-slate-700 dark:text-slate-300">
<span class="material-symbols-outlined">remove</span>
</button>
<button class="mt-2 flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg">
<span class="material-symbols-outlined">near_me</span>
</button>
</div>
</div>
<!-- Bottom Sliding Sheet -->
<div class="absolute bottom-[68px] left-0 right-0 bg-white dark:bg-slate-900 rounded-t-xl shadow-[0_-10px_30px_rgba(0,0,0,0.1)] border-t border-slate-200 dark:border-slate-800 flex flex-col max-h-[60%]">
<div class="flex justify-center py-2">
<div class="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
</div>
<div class="overflow-y-auto px-5 pb-6">
<div class="flex justify-between items-start mb-4">
<div>
<h2 class="text-xl font-bold">Evening Commute Analysis</h2>
<p class="text-slate-500 text-sm">Via Market St &amp; 5th Ave</p>
</div>
<div class="bg-orange-100 dark:bg-orange-900/30 px-3 py-1.5 rounded-lg border border-orange-200 dark:border-orange-800/50">
<span class="text-orange-700 dark:text-orange-400 font-bold text-lg">142</span>
<span class="text-orange-600 dark:text-orange-500 text-xs font-medium ml-1">AQI</span>
</div>
</div>
<!-- Stats Grid -->
<div class="grid grid-cols-3 gap-3 mb-6">
<div class="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
<p class="text-[10px] text-slate-500 font-bold uppercase mb-1">Duration</p>
<p class="font-bold text-slate-900 dark:text-white">45 mins</p>
</div>
<div class="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
<p class="text-[10px] text-slate-500 font-bold uppercase mb-1">Distance</p>
<p class="font-bold text-slate-900 dark:text-white">2.4 mi</p>
</div>
<div class="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
<p class="text-[10px] text-slate-500 font-bold uppercase mb-1">Exposure</p>
<p class="font-bold text-orange-600">Unhealthy</p>
</div>
</div>
<!-- Pollution Hotspots List -->
<div class="mb-6">
<h3 class="text-sm font-bold text-slate-900 dark:text-white mb-3">Pollution Hotspots</h3>
<div class="space-y-3">
<div class="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-red-500">dangerous</span>
<div>
<p class="text-sm font-bold leading-tight">Market St Intersection</p>
<p class="text-xs text-slate-500">Heavy traffic congestion</p>
</div>
</div>
<span class="text-xs font-bold text-red-600 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded">AQI 182</span>
</div>
<div class="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/10 rounded-xl border border-orange-100 dark:border-orange-900/20">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-orange-500">warning</span>
<div>
<p class="text-sm font-bold leading-tight">5th Ave Tunnel</p>
<p class="text-xs text-slate-500">Poor ventilation area</p>
</div>
</div>
<span class="text-xs font-bold text-orange-600 bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded">AQI 155</span>
</div>
</div>
</div>
<!-- Call to Action -->
<button class="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mb-2">
<span class="material-symbols-outlined">route</span>
                    View Alternative Routes
                </button>
<p class="text-center text-xs text-slate-400">Suggesting a cleaner 3.1 mile path (+10 mins)</p>
</div>
</div>
<!-- Bottom Navigation Bar -->
<div class="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pb-6 pt-2 z-20">
<div class="flex justify-between items-center">
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500" href="#">
<span class="material-symbols-outlined">home</span>
<p class="text-[10px] font-medium leading-normal tracking-wide">Home</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500" href="#">
<span class="material-symbols-outlined">description</span>
<p class="text-[10px] font-medium leading-normal tracking-wide">Report</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined fill-[1]">map</span>
<p class="text-[10px] font-bold leading-normal tracking-wide">Map</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500" href="#">
<span class="material-symbols-outlined">insights</span>
<p class="text-[10px] font-medium leading-normal tracking-wide">Insights</p>
</a>
<a class="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500" href="#">
<span class="material-symbols-outlined">person</span>
<p class="text-[10px] font-medium leading-normal tracking-wide">Profile</p>
</a>
</div>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

const ScreenalternativeRoutesComparison = ({ navigation }) => {
  const htmlContent = `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#4a8fe3",
                        "background-light": "#f6f7f8",
                        "background-dark": "#121820",
                        "warning": "#f59e0b",
                        "danger": "#ef4444",
                        "success": "#10b981",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "1rem",
                        "xl": "1.5rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased">
<div class="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-white dark:bg-background-dark shadow-2xl overflow-x-hidden">
<!-- TopAppBar -->
<div class="sticky top-0 z-20 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
<div class="flex items-center p-4 justify-between">
<div class="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">
<span class="material-symbols-outlined">arrow_back</span>
</div>
<h2 class="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Choose Your Route</h2>
</div>
</div>
<!-- Scrollable Content -->
<div class="flex-1 overflow-y-auto pb-32">
<div class="px-4 pt-6 pb-2">
<h3 class="text-slate-900 dark:text-slate-100 text-xl font-extrabold tracking-tight">Available Routes</h3>
<p class="text-slate-500 dark:text-slate-400 text-sm">Select the best path based on your health goals.</p>
</div>
<!-- Route 1: Current (Fastest) -->
<div class="p-4 @container">
<div class="flex flex-col items-stretch justify-start rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden ring-2 ring-danger/10">
<div class="relative w-full aspect-[21/9] bg-slate-100 dark:bg-slate-800">
<div class="absolute inset-0 bg-center bg-cover" data-alt="Map view showing the fastest route in orange" data-location="San Francisco" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZd2RgkN_06PpMsmOlds-NjRDcos_Y5soTWOG-ZYWV0hjXhQwFlAoI6i2Tl5IO3pnIQ_KzG5dyO6HTxuMpTLnEd9weg5aVbU3J43zs-9etJzNTQl1nYIG_6HQ75qUeSl7KCdEtRuQt6YxopHfuVZ0OQEUbf8Fr4zBk6u5jbKfXnyXePKkYy002mEWgorl8VB_vOR3Q9coELQ1auwBUO2-MMDwRO3_34Jv8F6QX30aEsCfPuYjvkn5ZNyyFg-nw-cPmtAsfiUUegTs");'></div>
<div class="absolute top-3 left-3 bg-danger text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Fastest</div>
</div>
<div class="flex w-full flex-col gap-3 p-4">
<div class="flex justify-between items-start">
<div>
<p class="text-danger text-xs font-bold uppercase tracking-widest">Orange Alert</p>
<p class="text-slate-900 dark:text-slate-100 text-lg font-bold">Current Route</p>
</div>
<div class="text-right">
<p class="text-slate-900 dark:text-slate-100 font-bold">45 mins</p>
<p class="text-slate-500 text-xs italic">2.4 mi</p>
</div>
</div>
<div class="flex flex-col gap-2 bg-danger/5 dark:bg-danger/10 p-3 rounded-lg border border-danger/10">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-danger text-sm">masks</span>
<p class="text-danger text-sm font-semibold">AQI 142 (Unhealthy)</p>
</div>
<div class="flex items-start gap-2">
<span class="material-symbols-outlined text-danger text-sm">warning</span>
<p class="text-slate-600 dark:text-slate-400 text-xs"><span class="font-bold">Hotspot:</span> Market St Intersection</p>
</div>
</div>
<button class="w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-11 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold transition-all active:scale-95">
                            Select Fastest
                        </button>
</div>
</div>
</div>
<!-- Route 2: Cleaner (Recommended) -->
<div class="p-4 @container">
<div class="flex flex-col items-stretch justify-start rounded-xl shadow-md border-2 border-primary bg-white dark:bg-slate-900 overflow-hidden relative">
<div class="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl z-10 uppercase">Recommended</div>
<div class="relative w-full aspect-[21/9] bg-slate-100 dark:bg-slate-800">
<div class="absolute inset-0 bg-center bg-cover" data-alt="Map view showing the moderate route in yellow" data-location="San Francisco" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZd2RgkN_06PpMsmOlds-NjRDcos_Y5soTWOG-ZYWV0hjXhQwFlAoI6i2Tl5IO3pnIQ_KzG5dyO6HTxuMpTLnEd9weg5aVbU3J43zs-9etJzNTQl1nYIG_6HQ75qUeSl7KCdEtRuQt6YxopHfuVZ0OQEUbf8Fr4zBk6u5jbKfXnyXePKkYy002mEWgorl8VB_vOR3Q9coELQ1auwBUO2-MMDwRO3_34Jv8F6QX30aEsCfPuYjvkn5ZNyyFg-nw-cPmtAsfiUUegTs");'></div>
</div>
<div class="flex w-full flex-col gap-3 p-4">
<div class="flex justify-between items-start">
<div>
<p class="text-warning text-xs font-bold uppercase tracking-widest">Yellow Zone</p>
<p class="text-slate-900 dark:text-slate-100 text-lg font-bold">Cleaner Route</p>
</div>
<div class="text-right">
<p class="text-slate-900 dark:text-slate-100 font-bold">55 mins</p>
<p class="text-slate-500 text-xs italic">3.1 mi</p>
</div>
</div>
<div class="flex flex-col gap-2 bg-warning/5 dark:bg-warning/10 p-3 rounded-lg border border-warning/10">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-warning text-sm">air</span>
<p class="text-warning text-sm font-semibold">AQI 65 (Moderate)</p>
</div>
<div class="flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-sm">verified</span>
<p class="text-slate-600 dark:text-slate-400 text-xs font-medium">70% less peak exposure</p>
</div>
</div>
<button class="w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-11 px-4 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/25 transition-all active:scale-95">
                            Select Recommended
                        </button>
</div>
</div>
</div>
<!-- Route 3: Greenest -->
<div class="p-4 @container">
<div class="flex flex-col items-stretch justify-start rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
<div class="relative w-full aspect-[21/9] bg-slate-100 dark:bg-slate-800">
<div class="absolute inset-0 bg-center bg-cover" data-alt="Map view showing the green route through a park" data-location="San Francisco" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZd2RgkN_06PpMsmOlds-NjRDcos_Y5soTWOG-ZYWV0hjXhQwFlAoI6i2Tl5IO3pnIQ_KzG5dyO6HTxuMpTLnEd9weg5aVbU3J43zs-9etJzNTQl1nYIG_6HQ75qUeSl7KCdEtRuQt6YxopHfuVZ0OQEUbf8Fr4zBk6u5jbKfXnyXePKkYy002mEWgorl8VB_vOR3Q9coELQ1auwBUO2-MMDwRO3_34Jv8F6QX30aEsCfPuYjvkn5ZNyyFg-nw-cPmtAsfiUUegTs");'></div>
<div class="absolute top-3 left-3 bg-success text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Healthiest</div>
</div>
<div class="flex w-full flex-col gap-3 p-4">
<div class="flex justify-between items-start">
<div>
<p class="text-success text-xs font-bold uppercase tracking-widest">Green Zone</p>
<p class="text-slate-900 dark:text-slate-100 text-lg font-bold">Greenest Route (Park Path)</p>
</div>
<div class="text-right">
<p class="text-slate-900 dark:text-slate-100 font-bold">62 mins</p>
<p class="text-slate-500 text-xs italic">3.5 mi</p>
</div>
</div>
<div class="flex flex-col gap-2 bg-success/5 dark:bg-success/10 p-3 rounded-lg border border-success/10">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-success text-sm">eco</span>
<p class="text-success text-sm font-semibold">AQI 42 (Good)</p>
</div>
<div class="flex items-start gap-2">
<span class="material-symbols-outlined text-success text-sm">nature_people</span>
<p class="text-slate-600 dark:text-slate-400 text-xs">90% less peak exposure, scenic view</p>
</div>
</div>
<button class="w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-11 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold transition-all active:scale-95">
                            Select Greenest
                        </button>
</div>
</div>
</div>
<!-- Small Map Preview Label -->
<div class="px-4 py-4">
<div class="flex items-center justify-between mb-3">
<h4 class="text-slate-900 dark:text-slate-100 font-bold">Route Visualization</h4>
<span class="text-primary text-xs font-bold flex items-center gap-1">
<span class="material-symbols-outlined text-sm">layers</span> Map View
                    </span>
</div>
<div class="rounded-xl h-32 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative border border-slate-200 dark:border-slate-800">
<div class="absolute inset-0 bg-center bg-cover opacity-60 grayscale-[0.5]" data-alt="Overview map with colored route overlays" data-location="San Francisco City Center" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCpuHxF5vdX2JY4I_ZmfcwYx1b77TE0FO4Hd1XEiTZ1dhxg0H4iJWMPWuykfyOzd0q5Djp-PoGEL1ditCsZ-bYYP7N3GiH1HgsGQv5X33qtBEGDiuAMQGOYajzf2sb4506ScbMHGcxxmjKDZmYUYDcdpEBwwo4TMlRFmG-Gw2yQTKWZDnt9K96v4eMHSnPd7NEE5VII1u-PLESj-DnZP0mhcCqTe1hapiwHlX1U4FjNHIkdB2kTFLS51sKFPB_DrRubkqEppBHGUbc");'></div>
<!-- Simplified Route Lines Overlay SVG -->
<svg class="absolute inset-0 w-full h-full pointer-events-none" viewbox="0 0 400 128">
<path d="M50 80 L150 70 L300 40" fill="none" stroke="#ef4444" stroke-linecap="round" stroke-width="4"></path>
<path d="M50 80 Q150 90 300 100" fill="none" stroke="#f59e0b" stroke-linecap="round" stroke-width="4"></path>
<path d="M50 80 C100 120 250 120 300 60" fill="none" stroke="#10b981" stroke-linecap="round" stroke-width="4"></path>
</svg>
</div>
</div>
</div>
<!-- Fixed CTA Bottom -->
<div class="absolute bottom-0 left-0 right-0 p-6 bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 z-30">
<button class="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-primary text-white text-lg font-bold shadow-xl shadow-primary/30 active:scale-[0.98] transition-all">
<span class="material-symbols-outlined mr-2">navigation</span>
<span>Start Navigation</span>
</button>
</div>
</div>
</body></html>`;
  return (
    <View style={flex: 1}>
      <WebView 
        originWhitelist={['*']}
        source={ html: htmlContent } 
        style={flex: 1} 
      />
      <View style={flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff', flexWrap: 'wrap'}>
        <Button title="Back" onPress={() => navigation.goBack()} />
        <Button title="Home" onPress={() => navigation.navigate('Screen1MainDashboard')} />

      </View>
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Screen1MainDashboard">
        <Stack.Screen name="ScreenrouteHistory" component={ScreenrouteHistory} options={{ title: "Route History" }} />
        <Stack.Screen name="ScreenrouteHistoryWithAchievements" component={ScreenrouteHistoryWithAchievements} options={{ title: "Route History With Achievements" }} />
        <Stack.Screen name="ScreenrouteAchievements" component={ScreenrouteAchievements} options={{ title: "Route Achievements" }} />
        <Stack.Screen name="ScreenshareAchievementModal" component={ScreenshareAchievementModal} options={{ title: "Share Achievement Modal" }} />
        <Stack.Screen name="ScreenmainDashboard" component={ScreenmainDashboard} options={{ title: "Main Dashboard" }} />
        <Stack.Screen name="ScreenhistoricalTrendsTimeline" component={ScreenhistoricalTrendsTimeline} options={{ title: "Historical Trends Timeline" }} />
        <Stack.Screen name="ScreenlogSymptom" component={ScreenlogSymptom} options={{ title: "Log Symptom" }} />
        <Stack.Screen name="ScreenmainDashboardWithLogFab" component={ScreenmainDashboardWithLogFab} options={{ title: "Main Dashboard With Log Fab" }} />
        <Stack.Screen name="ScreenlogSuccessConfirmation" component={ScreenlogSuccessConfirmation} options={{ title: "Log Success Confirmation" }} />
        <Stack.Screen name="ScreenhealthInsights" component={ScreenhealthInsights} options={{ title: "Health Insights" }} />
        <Stack.Screen name="ScreenexposureReportDetails" component={ScreenexposureReportDetails} options={{ title: "Exposure Report Details" }} />
        <Stack.Screen name="ScreencommuteMapView" component={ScreencommuteMapView} options={{ title: "Commute Map View" }} />
        <Stack.Screen name="ScreenalternativeRoutesComparison" component={ScreenalternativeRoutesComparison} options={{ title: "Alternative Routes Comparison" }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
