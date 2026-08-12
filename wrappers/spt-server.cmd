@echo off
if exist "%~dp0SPT.Server.lnk" (
    SPT.Server.lnk
    exit /b
)
if exist "%~dp0SPT_Runtime\SPT.Server.exe" (
    cd /d "%~dp0SPT_Runtime"
    SPT.Server.exe
    exit /b
)
if exist "%~dp0SPT\SPT.Server.exe" (
    cd /d "%~dp0SPT"
    SPT.Server.exe
    exit /b
)
echo SPT.Server.exe not found. Looked for SPT.Server.lnk, SPT_Runtime and SPT.
exit /b 1
