$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Port = 5173
$Prefix = "http://localhost:$Port/"

$ContentTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".html" = "text/html; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".md" = "text/markdown; charset=utf-8"
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)

try {
  $Listener.Start()
  Write-Host "AllTrain prototype running at $Prefix"
  Write-Host "Press Ctrl+C to stop."
  Start-Process $Prefix

  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $RequestPath = [System.Uri]::UnescapeDataString($Context.Request.Url.AbsolutePath)

    if ($RequestPath -eq "/") {
      $RelativePath = "index.html"
    } else {
      $RelativePath = $RequestPath.TrimStart("/")
    }

    $FilePath = [System.IO.Path]::GetFullPath((Join-Path $Root $RelativePath))

    if (-not $FilePath.StartsWith($Root)) {
      $Context.Response.StatusCode = 403
      $Bytes = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
      $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      $Context.Response.Close()
      continue
    }

    if (-not (Test-Path -LiteralPath $FilePath -PathType Leaf)) {
      $Context.Response.StatusCode = 404
      $Bytes = [System.Text.Encoding]::UTF8.GetBytes("Not found")
      $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      $Context.Response.Close()
      continue
    }

    $Extension = [System.IO.Path]::GetExtension($FilePath)
    if ($ContentTypes.ContainsKey($Extension)) {
      $Context.Response.ContentType = $ContentTypes[$Extension]
    } else {
      $Context.Response.ContentType = "application/octet-stream"
    }

    $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
    $Context.Response.ContentLength64 = $Bytes.Length
    $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
    $Context.Response.Close()
  }
} finally {
  if ($Listener.IsListening) {
    $Listener.Stop()
  }

  $Listener.Close()
}
