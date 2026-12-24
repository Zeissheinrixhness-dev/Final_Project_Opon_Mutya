Add-Type -AssemblyName System.Drawing

$bitmap = [System.Drawing.Bitmap]::new(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$rect = [System.Drawing.Rectangle]::new(0, 0, 1200, 630)
$start = [System.Drawing.ColorTranslator]::FromHtml('#123b59')
$end = [System.Drawing.ColorTranslator]::FromHtml('#65add0')
$gradient = [System.Drawing.Drawing2D.LinearGradientBrush]::new($rect, $start, $end, 25)
$graphics.FillRectangle($gradient, $rect)

function New-PreviewBrush([string]$color) {
    return [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($color))
}
function Draw-PreviewText([string]$text, [int]$size, [int]$x, [int]$y, [string]$color, [bool]$bold) {
    $style = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
    $font = [System.Drawing.Font]::new('Arial', $size, $style, [System.Drawing.GraphicsUnit]::Pixel)
    $brush = New-PreviewBrush $color
    $graphics.DrawString($text, $font, $brush, [single]$x, [single]$y)
    $brush.Dispose()
    $font.Dispose()
}
$panel = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(32, 255, 255, 255))
$graphics.FillEllipse($panel, 830, -145, 380, 380)
$graphics.FillRectangle($panel, 760, 124, 340, 380)
$cloud = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#e4f7ff'), 12)
$cloud.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$cloud.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$graphics.DrawArc($cloud, 850, 188, 133, 133, 180, 180)
$graphics.DrawArc($cloud, 950, 222, 118, 100, 235, 215)
$graphics.DrawArc($cloud, 806, 263, 88, 88, 90, 180)
$graphics.DrawLine($cloud, 850, 351, 1009, 351)
$graphics.FillRectangle($panel, 812, 409, 235, 12)
$graphics.FillRectangle($panel, 812, 445, 170, 12)
Draw-PreviewText 'DODZKIAN LLC  /  CLOUD STORAGE' 22 88 150 '#c8efff' $true
Draw-PreviewText 'Your files,' 70 82 215 '#ffffff' $true
Draw-PreviewText 'in a safer home.' 70 82 295 '#ffffff' $true
Draw-PreviewText 'Protected. Accessible. Trusted.' 26 88 410 '#e5f5fc' $false
$white = New-PreviewBrush '#ffffff'
$graphics.FillRectangle($white, 90, 490, 235, 54)
Draw-PreviewText 'Explore DodzKian' 20 105 502 '#164c6e' $true
$bitmap.Save((Join-Path $PSScriptRoot 'social-preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$white.Dispose()
$cloud.Dispose()
$panel.Dispose()
$gradient.Dispose()
$graphics.Dispose()
$bitmap.Dispose()
