@echo off
rem Projet Plume : affiche les chiffres d utilisation du site (exercices faits, regles les plus travaillees).
rem Double-cliquez sur ce fichier.
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8
echo Lecture des chiffres (quelques secondes)...
python -I outils\stats.py
echo.
pause
