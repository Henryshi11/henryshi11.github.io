# Lotus Pond wallpaper launcher (Windows 10 / 11)
# Opens the wallpaper in a chromeless Edge/Chrome window, re-parents that window behind the desktop icons
# (same technique Lively / Wallpaper Engine use) and forwards the mouse to it while the cursor is over the desktop.
$ErrorActionPreference = 'Stop'
$root   = Split-Path -Parent $MyInvocation.MyCommand.Path
$data   = Join-Path $env:LOCALAPPDATA 'LotusPondWallpaper'
New-Item -ItemType Directory -Force -Path $data | Out-Null
$logf   = Join-Path $data 'log.txt'
function Log($m){ try { Add-Content -Path $logf -Value ("{0}  {1}" -f (Get-Date -Format 'HH:mm:ss'), $m) } catch {} }
if (Test-Path $logf) { if ((Get-Item $logf).Length -gt 200KB) { Remove-Item $logf -Force } }
Log '--- start'

Add-Type -TypeDefinition @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class W {
  public delegate bool EnumProc(IntPtr h, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] public struct POINT { public int X, Y; }
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc p, IntPtr l);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern IntPtr FindWindow(string c, string t);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern IntPtr FindWindowEx(IntPtr p, IntPtr a, string c, string t);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr SendMessageTimeout(IntPtr h, uint m, IntPtr w, IntPtr l, uint f, uint t, out IntPtr r);
  [DllImport("user32.dll")] public static extern IntPtr SetParent(IntPtr c, IntPtr p);
  [DllImport("user32.dll", EntryPoint="GetWindowLongPtrW")] public static extern IntPtr GetWindowLongPtr(IntPtr h, int i);
  [DllImport("user32.dll", EntryPoint="SetWindowLongPtrW")] public static extern IntPtr SetWindowLongPtr(IntPtr h, int i, IntPtr v);
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint flags);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] public static extern int GetSystemMetrics(int i);
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);
  [DllImport("user32.dll")] public static extern IntPtr WindowFromPoint(POINT p);
  [DllImport("user32.dll")] public static extern IntPtr GetAncestor(IntPtr h, uint f);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int k);

  public static string Cls(IntPtr h){ var sb = new StringBuilder(256); GetClassName(h, sb, 256); return sb.ToString(); }
  public static string Txt(IntPtr h){ var sb = new StringBuilder(512); GetWindowText(h, sb, 512); return sb.ToString(); }

  // top-level browser window whose title contains the given text
  public static IntPtr FindBrowser(string sub){
    IntPtr found = IntPtr.Zero;
    EnumWindows(delegate(IntPtr h, IntPtr l){
      if (Cls(h) == "Chrome_WidgetWin_1" && Txt(h).IndexOf(sub, StringComparison.OrdinalIgnoreCase) >= 0){ found = h; return false; }
      return true;
    }, IntPtr.Zero);
    return found;
  }
  // the window that sits behind the desktop icons; sets pdirect=true when it is a child of Progman (Windows 11 24H2)
  public static IntPtr FindWorkerW(IntPtr progman, out bool childOfProgman){
    IntPtr ww = IntPtr.Zero;
    EnumWindows(delegate(IntPtr h, IntPtr l){
      if (FindWindowEx(h, IntPtr.Zero, "SHELLDLL_DefView", null) != IntPtr.Zero){
        ww = FindWindowEx(IntPtr.Zero, h, "WorkerW", null);
      }
      return true;
    }, IntPtr.Zero);
    childOfProgman = false;
    if (ww == IntPtr.Zero){
      ww = FindWindowEx(progman, IntPtr.Zero, "WorkerW", null);
      if (ww != IntPtr.Zero) childOfProgman = true;
    }
    return ww;
  }
  public static string RootClassAt(int x, int y){
    POINT p; p.X = x; p.Y = y;
    IntPtr h = WindowFromPoint(p);
    if (h == IntPtr.Zero) return "";
    IntPtr r = GetAncestor(h, 2);
    return Cls(r == IntPtr.Zero ? h : r);
  }
}
"@
[void][W]::SetProcessDPIAware()

# ---- stop a previous instance --------------------------------------------------------------
$pidf = Join-Path $data 'host.pid'
if (Test-Path $pidf) {
  try { $old = [int](Get-Content $pidf -ErrorAction Stop); if ($old -ne $PID) { Stop-Process -Id $old -Force -ErrorAction SilentlyContinue } } catch {}
}
Get-CimInstance Win32_Process -Filter "Name='msedge.exe' OR Name='chrome.exe'" -ErrorAction SilentlyContinue |
  Where-Object { $_.CommandLine -like '*LotusPondWallpaper*' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 500
Set-Content -Path $pidf -Value $PID

# ---- find a browser -------------------------------------------------------------------------
$cands = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$exe = $cands | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $exe) { Log 'no Edge/Chrome found'; Add-Type -AssemblyName PresentationFramework; [System.Windows.MessageBox]::Show('Microsoft Edge or Google Chrome is required.','Lotus Pond') | Out-Null; exit 1 }
Log "browser: $exe"

# ---- local cursor server --------------------------------------------------------------------
$listener = $null; $port = 0
foreach ($p in 47310..47340) {
  try { $l = New-Object System.Net.HttpListener; $l.Prefixes.Add("http://127.0.0.1:$p/"); $l.Start(); $listener = $l; $port = $p; break } catch { }
}
Log "cursor server port: $port"

# ---- launch ---------------------------------------------------------------------------------
$sw = [W]::GetSystemMetrics(0); $sh = [W]::GetSystemMetrics(1)
$vx = [W]::GetSystemMetrics(76); $vy = [W]::GetSystemMetrics(77)
$url = ([Uri](Join-Path $root 'index.html')).AbsoluteUri
if ($port -gt 0) { $url += "?host=$port" }
$profile = Join-Path $data 'profile'
$args = @(
  "--app=$url", "--user-data-dir=`"$profile`"", "--no-first-run", "--no-default-browser-check", "--disable-extensions",
  "--allow-file-access-from-files", "--autoplay-policy=no-user-gesture-required",
  "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=d3d11",
  "--disable-features=CalculateNativeWinOcclusion,Translate",
  "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows",
  "--window-position=0,0", "--window-size=$sw,$sh"
)
Start-Process -FilePath $exe -ArgumentList $args | Out-Null

$hwnd = [IntPtr]::Zero
for ($i = 0; $i -lt 160; $i++) { $hwnd = [W]::FindBrowser('Lotus Pond'); if ($hwnd -ne [IntPtr]::Zero) { break }; Start-Sleep -Milliseconds 250 }
if ($hwnd -eq [IntPtr]::Zero) { Log 'browser window not found'; exit 1 }
Log ("browser window: {0}" -f $hwnd)

# ---- embed behind the desktop icons ----------------------------------------------------------
function Attach {
  $progman = [W]::FindWindow('Progman', $null)
  $res = [IntPtr]::Zero
  [void][W]::SendMessageTimeout($progman, 0x052C, [IntPtr]::new(0xD), [IntPtr]::new(1), 0, 1000, [ref]$res)
  Start-Sleep -Milliseconds 300
  $child = $false
  $ww = [W]::FindWorkerW($progman, [ref]$child)
  if ($ww -eq [IntPtr]::Zero) { $ww = $progman; $child = $true }
  Log ("progman={0} workerw={1} childOfProgman={2}" -f $progman, $ww, $child)
  # chromeless child window
  $GWL_STYLE = -16; $GWL_EXSTYLE = -20
  $style = [long][W]::GetWindowLongPtr($hwnd, $GWL_STYLE)
  $style = ($style -band (-bnot 0x00CF0000L)) -bor 0x40000000L -bor 0x10000000L   # no caption/border/sysmenu, WS_CHILD, WS_VISIBLE
  [void][W]::SetWindowLongPtr($hwnd, $GWL_STYLE, [IntPtr]$style)
  $ex = [long][W]::GetWindowLongPtr($hwnd, $GWL_EXSTYLE)
  $ex = ($ex -band (-bnot 0x00040000L)) -bor 0x00000080L                            # no app-window entry, tool window
  [void][W]::SetWindowLongPtr($hwnd, $GWL_EXSTYLE, [IntPtr]$ex)
  [void][W]::SetParent($hwnd, $ww)
  # child coordinates are relative to the parent, which starts at the virtual-screen origin
  $x = -$vx; $y = -$vy
  # HWND_BOTTOM keeps it under the icon layer when parented to Progman (Win11 24H2)
  [void][W]::SetWindowPos($hwnd, [IntPtr]1, $x, $y, $sw, $sh, 0x0010 -bor 0x0020 -bor 0x0040)  # NOACTIVATE|FRAMECHANGED|SHOWWINDOW
  [void][W]::ShowWindow($hwnd, 5)
  return $ww
}
$parent = Attach
Log 'attached'

# ---- serve cursor state while the desktop is what the user is looking at ------------------------
$sw0 = [double]$sw; $sh0 = [double]$sh
$desktopClasses = @('Progman','WorkerW','SHELLDLL_DefView','SysListView32')
$taskClasses = @('Shell_TrayWnd','Shell_SecondaryTrayWnd','NotifyIconOverflowWindow','TopLevelWindowForOverflowXamlIsland')
$clock = [System.Diagnostics.Stopwatch]::StartNew(); $lastCheck = 0
$task = $null
try {
  while ($true) {
    if ($listener -and -not $task) { $task = $listener.GetContextAsync() }
    $got = $false
    if ($task) { $got = $task.Wait(500) } else { Start-Sleep -Milliseconds 500 }
    if ($got) {
      $ctx = $task.Result; $task = $null
      try {
        $pt = New-Object W+POINT; [void][W]::GetCursorPos([ref]$pt)
        $cls = [W]::RootClassAt($pt.X, $pt.Y)
        $over = ($desktopClasses -contains $cls) -and ($pt.X -ge 0) -and ($pt.Y -ge 0) -and ($pt.X -lt $sw) -and ($pt.Y -lt $sh)
        $down = (([W]::GetAsyncKeyState(0x01) -band 0x8000) -ne 0)
        # pause rendering while a maximised / full-screen window hides the desktop
        $paused = $false
        $fg = [W]::GetForegroundWindow()
        if ($fg -ne [IntPtr]::Zero -and $fg -ne $hwnd) {
          $fc = [W]::Cls($fg)
          if (($desktopClasses -notcontains $fc) -and ($taskClasses -notcontains $fc)) {
            $r = New-Object W+RECT; [void][W]::GetWindowRect($fg, [ref]$r)
            if ([W]::IsZoomed($fg) -or (($r.R - $r.L) -ge $sw -and ($r.B - $r.T) -ge $sh)) { $paused = $true }
          }
        }
        $json = '{{"a":{0},"d":{1},"p":{2},"x":{3},"y":{4}}}' -f ($(if ($over) {1} else {0})), ($(if ($down) {1} else {0})), ($(if ($paused) {1} else {0})), ([math]::Round($pt.X / $sw0, 4).ToString([Globalization.CultureInfo]::InvariantCulture)), ([math]::Round($pt.Y / $sh0, 4).ToString([Globalization.CultureInfo]::InvariantCulture))
        $bytes = [Text.Encoding]::UTF8.GetBytes($json)
        $ctx.Response.AddHeader('Access-Control-Allow-Origin', '*')
        $ctx.Response.AddHeader('Access-Control-Allow-Private-Network', 'true')
        $ctx.Response.ContentType = 'application/json'
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        $ctx.Response.Close()
      } catch { try { $ctx.Response.Abort() } catch {} }
    }
    if ($clock.ElapsedMilliseconds - $lastCheck -gt 2000) {
      $lastCheck = $clock.ElapsedMilliseconds
      if (-not [W]::IsWindow($hwnd)) { Log 'browser closed - exiting'; break }
      # Explorer restarted: re-embed
      if (-not [W]::IsWindow($parent)) { Log 'desktop window changed - re-attaching'; try { $parent = Attach } catch { Log "re-attach failed: $_" } }
    }
  }
} finally {
  try { if ($listener) { $listener.Stop() } } catch {}
  Remove-Item $pidf -Force -ErrorAction SilentlyContinue
  Log 'stopped'
}
