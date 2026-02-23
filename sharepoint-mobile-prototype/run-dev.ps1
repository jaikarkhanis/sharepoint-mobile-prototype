# Add Node.js to PATH
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH

# Navigate to project directory
Set-Location "c:\Users\jaikarkhanis\SPM Mock\sharepoint-mobile-prototype"

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install

# Start development server
Write-Host "`nStarting development server..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
npm run dev
