$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repoRoot

$expectedRemote = 'https://github.com/anhanhissinging22/DIGIgovt.git'
$actualRemote = (git remote get-url origin).Trim()
if ($actualRemote -ne $expectedRemote) {
    Write-Error "Auto-sync stopped: origin is '$actualRemote', expected '$expectedRemote'."
    exit 1
}

$branch = 'main'
$gitDirectory = [System.IO.Path]::GetFullPath((Join-Path $repoRoot '.git')).TrimEnd([System.IO.Path]::DirectorySeparatorChar)
function Test-GitMetadataPath([string]$path) {
    $fullPath = [System.IO.Path]::GetFullPath($path)
    return $fullPath.Equals($gitDirectory, [System.StringComparison]::OrdinalIgnoreCase) -or
        $fullPath.StartsWith($gitDirectory + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase)
}

$watcher = [System.IO.FileSystemWatcher]::new($repoRoot, '*')
$watcher.IncludeSubdirectories = $true
$watcher.NotifyFilter = [System.IO.NotifyFilters]::FileName -bor
    [System.IO.NotifyFilters]::DirectoryName -bor
    [System.IO.NotifyFilters]::LastWrite -bor
    [System.IO.NotifyFilters]::Size
$watcher.InternalBufferSize = 32768
$watcher.EnableRaisingEvents = $true

$eventNames = @('Changed', 'Created', 'Deleted', 'Renamed')
foreach ($eventName in $eventNames) {
    Register-ObjectEvent -InputObject $watcher -EventName $eventName -SourceIdentifier "DigigovtSync$eventName" | Out-Null
}

Write-Host 'Watching saved files. Changes will be committed and pushed to anhanhissinging22/DIGIgovt.'

try {
    while ($true) {
        $eventRecord = Wait-Event -Timeout 2
        if ($null -eq $eventRecord) { continue }

        $changedPath = $eventRecord.SourceEventArgs.FullPath
        Remove-Event -EventIdentifier $eventRecord.EventIdentifier
        if (Test-GitMetadataPath $changedPath) { continue }

        $lastChange = [DateTime]::UtcNow
        do {
            $pendingEvents = Get-Event | Where-Object { $_.SourceIdentifier -like 'DigigovtSync*' }
            foreach ($pending in $pendingEvents) {
                if (-not (Test-GitMetadataPath $pending.SourceEventArgs.FullPath)) {
                    $lastChange = [DateTime]::UtcNow
                }
                Remove-Event -EventIdentifier $pending.EventIdentifier
            }
            if (([DateTime]::UtcNow - $lastChange).TotalSeconds -lt 3) {
                Start-Sleep -Milliseconds 400
            }
        } while (([DateTime]::UtcNow - $lastChange).TotalSeconds -lt 3)

        $workingChanges = git status --porcelain --untracked-files=all
        if ($workingChanges) {
            git add --all
            if ($LASTEXITCODE -ne 0) { Write-Warning 'git add failed; the next file save will retry.'; continue }

            git diff --cached --quiet
            if ($LASTEXITCODE -ne 0) {
                $commitMessage = 'Auto-sync from VS Code: ' + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
                git commit -m $commitMessage
                if ($LASTEXITCODE -ne 0) { Write-Warning 'git commit failed; check Git identity or resolve the reported issue.'; continue }
            }
        }

        git pull --rebase --autostash origin $branch
        if ($LASTEXITCODE -ne 0) { Write-Warning 'GitHub has changes that could not be rebased automatically. Resolve the conflict, then sync again.'; continue }

        git push origin $branch
        if ($LASTEXITCODE -eq 0) {
            Write-Host ('Synced to GitHub at ' + (Get-Date -Format 'HH:mm:ss'))
        } else {
            Write-Warning 'Push failed; check the GitHub sign-in/network connection. A later save will retry.'
        }
    }
}
finally {
    $watcher.EnableRaisingEvents = $false
    $watcher.Dispose()
    foreach ($eventName in $eventNames) {
        Unregister-Event -SourceIdentifier "DigigovtSync$eventName" -ErrorAction SilentlyContinue
    }
}
