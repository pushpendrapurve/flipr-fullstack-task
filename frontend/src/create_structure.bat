@echo off
echo Creating folder structure...

REM Create folders
mkdir components
mkdir pages
mkdir services
mkdir utils
mkdir assets

REM Create component subfolders
mkdir components\common
mkdir components\landing
mkdir components\admin
mkdir components\forms

REM Create component files
echo // Header Component > components\common\Header.jsx
echo // Footer Component > components\common\Footer.jsx
echo // Hero Component > components\landing\Hero.jsx
echo // Projects Component > components\landing\Projects.jsx
echo // Clients Component > components\landing\Clients.jsx
echo // ContactForm Component > components\landing\ContactForm.jsx
echo // Newsletter Component > components\landing\Newsletter.jsx

REM Create page files
echo // Landing Page > pages\LandingPage.jsx
echo // Admin Page > pages\AdminPage.jsx

REM Create service files
echo // API Service > services\api.js

echo Structure created successfully!
pause