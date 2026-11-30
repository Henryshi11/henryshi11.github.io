$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$bat  = Join-Path $root 'Start-LotusPond.bat'
$lnk  = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Startup\LotusPond.lnk'
$s = (New-Object -ComObject WScript.Shell).CreateShortcut($lnk)
$s.TargetPath = $bat; $s.WorkingDirectory = $root; $s.WindowStyle = 7; $s.Save()
