@echo off
rem Projet Plume : reporte dans le projet les relectures exportees depuis la page Relecture.
rem Double-cliquez sur ce fichier : il prend le dernier fichier relectures-....json telecharge.
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8
python -I outils\appliquer_relectures.py
echo.
pause
