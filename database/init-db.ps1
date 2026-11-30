# =============================================================
# TaskFlow - initialisation de la base MySQL
#   1. cree la base + les tables (schema.sql)
#   2. insere le jeu de test (data.sql)
#   3. cree l'utilisateur applicatif defini dans database/.env
# Usage (depuis la racine du projet) :
#   powershell -ExecutionPolicy Bypass -File database\init-db.ps1
# Le mot de passe root MySQL est demande une seule fois.
# (Fichier volontairement sans accents : PowerShell 5.1 lit les .ps1 en ANSI.)
# =============================================================
param([string]$RootUser = 'root')
$ErrorActionPreference = 'Stop'
$OutputEncoding = New-Object System.Text.UTF8Encoding $false
$dir = $PSScriptRoot

# --- Localiser mysql.exe (PATH, puis installations MySQL Server classiques)
$mysql = (Get-Command mysql -ErrorAction SilentlyContinue).Source
if (-not $mysql) {
  $mysql = Get-ChildItem 'C:\Program Files\MySQL\MySQL Server *\bin\mysql.exe' -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
}
if (-not $mysql) { throw "mysql.exe introuvable : installez MySQL Server ou ajoutez-le au PATH." }

# --- Lire database/.env
$envFile = Join-Path $dir '.env'
if (-not (Test-Path $envFile)) { throw "Creez $envFile a partir de .env.example avant de lancer ce script." }
$cfg = @{}
foreach ($line in Get-Content $envFile) {
  if ($line -match '^\s*([A-Z_]+)\s*=\s*(.*?)\s*$') { $cfg[$Matches[1]] = $Matches[2] }
}
foreach ($k in 'DB_HOST','DB_PORT','DB_NAME','DB_USER','DB_PASSWORD') {
  if (-not $cfg[$k]) { throw "Variable $k manquante dans $envFile" }
}
if ($cfg.DB_PASSWORD -eq 'change-moi') { throw "Choisissez un vrai DB_PASSWORD dans $envFile" }

# --- Mot de passe root, transmis via MYSQL_PWD (jamais affiche ni ecrit sur disque)
if (-not $env:MYSQL_ROOT_PWD) {
  $secure = Read-Host "Mot de passe MySQL de $RootUser" -AsSecureString
  $rootPwd = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
} else { $rootPwd = $env:MYSQL_ROOT_PWD }

function Invoke-MySql([string]$user, [string]$password, [string]$sql, [string]$db = '') {
  $env:MYSQL_PWD = $password
  $mysqlArgs = @('--default-character-set=utf8mb4', '-h', $cfg.DB_HOST, '-P', $cfg.DB_PORT, '-u', $user, '-e', $sql)
  if ($db) { $mysqlArgs += $db }
  & $mysql @mysqlArgs
  if ($LASTEXITCODE -ne 0) { throw "Echec MySQL (code $LASTEXITCODE)" }
}

try {
  # 'source' laisse mysql lire les fichiers lui-meme (UTF-8 conserve)
  foreach ($f in 'schema.sql', 'data.sql') {
    Write-Host "-> $f"
    $path = (Join-Path $dir $f).Replace('\', '/')
    Invoke-MySql $RootUser $rootPwd "source $path"
  }

  $u = $cfg.DB_USER
  $p = $cfg.DB_PASSWORD.Replace("'", "''")
  $db = $cfg.DB_NAME
  Write-Host "-> utilisateur $u"
  Invoke-MySql $RootUser $rootPwd (
    "CREATE USER IF NOT EXISTS '$u'@'localhost' IDENTIFIED BY '$p'; " +
    "CREATE USER IF NOT EXISTS '$u'@'%' IDENTIFIED BY '$p'; " +
    "ALTER USER '$u'@'localhost' IDENTIFIED BY '$p'; " +
    "ALTER USER '$u'@'%' IDENTIFIED BY '$p'; " +
    "GRANT SELECT, INSERT, UPDATE, DELETE ON $db.* TO '$u'@'localhost'; " +
    "GRANT SELECT, INSERT, UPDATE, DELETE ON $db.* TO '$u'@'%';")

  # --- Test de connexion avec le compte applicatif (celui qu'utilisera l'API)
  Write-Host "-> test de connexion en tant que $u"
  Invoke-MySql $u $cfg.DB_PASSWORD "SELECT COUNT(*) AS taches FROM taches;" $db
  Write-Host "OK : base '$db' prete, connexion '$u' fonctionnelle."
}
finally {
  Remove-Item Env:MYSQL_PWD -ErrorAction SilentlyContinue
}
