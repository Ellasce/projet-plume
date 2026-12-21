@echo off
rem Projet Plume : affiche les messages recus par la page Contact du site.
rem Double-cliquez sur ce fichier. Les messages affiches sont ensuite marques comme lus.
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8
echo Lecture des messages (quelques secondes)...
echo.
python -I outils\stats.py messages
echo.
pause
