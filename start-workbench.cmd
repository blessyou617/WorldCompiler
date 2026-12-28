@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0" || exit /b 1
title WorldCompiler
set "check=import sys; sys.exit(sys.version_info < (3, 8))"
set "selector="

rem Search the entire PATH so a Store shortcut or old Python cannot hide a usable install.
for /f "delims=" %%P in ('%SystemRoot%\System32\where.exe $PATH:python.exe 2^>nul') do (
    if /i not "%%~dpP"=="%LOCALAPPDATA%\Microsoft\WindowsApps\" (
        "%%P" -c "%check%" >nul 2>&1 && (
            set "runner=%%P"
            goto launch
        )
    )
)
set "selector=-3"
for /f "delims=" %%P in ('%SystemRoot%\System32\where.exe $PATH:py.exe 2^>nul') do (
    "%%P" -3 -c "%check%" >nul 2>&1 && (
        set "runner=%%P"
        goto launch
    )
)
echo WorldCompiler needs Python 3.8 or later.
echo Install Python from https://www.python.org/downloads/windows/
echo Enable the Python launcher or add Python to PATH, then run this file again.
pause
exit /b 1

:launch
"%runner%" %selector% -X utf8 workbench.py --open
set "result=%errorlevel%"
if not "%result%"=="0" pause
exit /b %result%
