# Extract URLs from sitemap
$sitemap = curl -s "https://www.charterlobodemar.es/sitemap.xml"
$urls = [regex]::Matches($sitemap, '<loc>(.*?)</loc>') | ForEach-Object { $_.Groups[1].Value }

Write-Host "=== ANALYZING ALL URLS ===" -ForegroundColor Green
Write-Host "Total URLs: $($urls.Count)`n"

$results = @()

foreach ($url in $urls) {
    Write-Host "Analyzing: $url" -ForegroundColor Cyan
    
    try {
        # Get response with headers
        $response = curl -s -w "`n%{http_code}" "$url"
        $httpCode = ($response -split "`n")[-1]
        $content = $response -join "`n" | Select-Object -SkipLast 1
        
        # Extract title
        $title = [regex]::Match($content, '<title>(.*?)</title>', 'IgnoreCase').Groups[1].Value
        
        # Extract meta description
        $metaDesc = [regex]::Match($content, '<meta name="description" content="(.*?)"', 'IgnoreCase').Groups[1].Value
        
        # Count words
        $textContent = [regex]::Replace($content, '<[^>]*>', '')
        $wordCount = ($textContent -split '\s+' | Where-Object { $_.Length -gt 0 }).Count
        
        # Check for noindex
        $noindex = $content -match 'noindex'
        
        # Check for h1
        $h1 = [regex]::Match($content, '<h1[^>]*>(.*?)</h1>', 'IgnoreCase').Groups[1].Value
        
        $results += @{
            URL = $url
            Status = $httpCode
            Title = $title
            Description = $metaDesc
            Words = $wordCount
            HasH1 = ![string]::IsNullOrEmpty($h1)
            H1Content = $h1
            HasNoindex = $noindex
        }
        
        Write-Host "  Status: $httpCode | Words: $wordCount | Title: $($title.Substring(0, [Math]::Min(50, $title.Length)))" -ForegroundColor Yellow
        
    } catch {
        Write-Host "  ERROR: $_" -ForegroundColor Red
        $results += @{
            URL = $url
            Status = "ERROR"
            Error = $_.Exception.Message
        }
    }
    
    Start-Sleep -Milliseconds 500
}

Write-Host "`n=== SUMMARY ===" -ForegroundColor Green
$results | Format-Table -AutoSize

Write-Host "`nIssues found:" -ForegroundColor Yellow
$results | Where-Object { $_.Status -ne "200" -or $_.HasNoindex -or [string]::IsNullOrEmpty($_.Title) } | Format-Table URL, Status, HasNoindex, Title
