@echo off
rem Double-click to copy the newest khejri-journeys.zip (in Downloads) into this repo. See update-site.ps1.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-site.ps1" %*
pause
