# PowerShell script to update theme colors from Amber/Gold to Royal Blue/Silver

$files = @(
    "app/dashboard/page.tsx",
    "components/dashboard/Navbar.tsx"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "Updating $file..."
        
        $content = Get-Content $file -Raw
        
        # Replace all amber colors with blue
        $content = $content -replace 'amber-400', 'blue-400'
        $content = $content -replace 'amber-500', 'blue-500'
        $content = $content -replace 'amber-600', 'blue-600'
        $content = $content -replace 'amber-300', 'blue-300'
        $content = $content -replace 'amber-200', 'blue-200'
        $content = $content -replace 'amber-700', 'blue-700'
        
        # Update text color on blue backgrounds for better contrast
        $content = $content -replace 'text-zinc-900" strokeWidth', 'text-white" strokeWidth'
        $content = $content -replace 'text-zinc-900 text-\[10px\]', 'text-white text-[10px]'
        $content = $content -replace 'text-zinc-900 text-xs', 'text-white text-xs'
        $content = $content -replace 'text-zinc-900 text-\[11px\]', 'text-white text-[11px]'
        $content = $content -replace 'text-zinc-900 font-bold', 'text-white font-bold'
        $content = $content -replace 'text-zinc-900 font-semibold', 'text-white font-semibold'
        
        # Update radial gradient color
        $content = $content -replace 'rgba\(212,175,55', 'rgba(59,130,246'
        
        Set-Content $file $content -NoNewline
        Write-Host "✓ Updated $file" -ForegroundColor Green
    } else {
        Write-Host "✗ File not found: $file" -ForegroundColor Red
    }
}

Write-Host "`nTheme update complete! Royal Blue & Silver theme applied." -ForegroundColor Cyan
