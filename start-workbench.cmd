@echo off
setlocal
cd /d "%~dp0" || exit /b 1
title WorldCompiler
python -X utf8 workbench.py --open
if errorlevel 1 pause
