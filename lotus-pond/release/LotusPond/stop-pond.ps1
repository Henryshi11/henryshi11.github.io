$data = Join-Path $env:LOCALAPPDATA 'LotusPondWallpaper'
$pidf = Join-Path $data 'host.pid'
if (Test-Path $pidf) { try { Stop-Process -Id ([int](Get-Content $pidf)) -Force -ErrorAction SilentlyContinue } catch {} ; Remove-Item $pidf -Force -ErrorAction SilentlyContinue }
Get-CimInstance Win32_Process -Filter "Name='msedge.exe' OR Name='chrome.exe'" -ErrorAction SilentlyContinue |
  Where-Object { $_.CommandLine -like '*LotusPondWallpaper*' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
# make Explorer repaint the normal wallpaper
Add-Type -TypeDefinition 'using System.Runtime.InteropServices; public static class S { [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern bool SystemParametersInfo(int a, int b, string c, int d); }'
[void][S]::SystemParametersInfo(0x14, 0, $null, 3)
