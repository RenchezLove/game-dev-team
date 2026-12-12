#requires -Version 7.0
[CmdletBinding(DefaultParameterSetName='Report')]
param(
    [Parameter(Mandatory, ParameterSetName='Report')]
    [ValidateNotNullOrEmpty()][string]$Report,
    [Parameter(Mandatory, ParameterSetName='Test')][switch]$SelfTest
)

# Only flag known wording failures. Never send, execute or save the supplied text.
function Find-ReportAmbiguity([string]$Draft) {
    $plain = $Draft -replace '[*_]', '' -replace '\s+', ' '
    if ($plain -match '\bбаланс\w*\b[^.!?]{0,60}\bне провер\w*|\bне провер\w*\b[^.!?]{0,60}\bбаланс\w*') {
        'Уточни, какой сценарий на каком устройстве не проверен и что игрок может заметить.'
    }
    if ($plain -match '\b(?:урон\w*|частот\w*|скорост\w*|здоровь\w*)\b[^.!?]{0,50}\b(?:сниж\w*|уменьш\w*|пада\w*|выраст\w*|увелич\w*)\s+(?:вплоть\s+)?до\s+\d+(?:[.,]\d+)?\s*%') {
        'Различи величину изменения и итоговое значение. Приведи пример с числами до и после.'
    }
    if ($plain -match '\bпомощ\w*\b[^.!?]{0,45}\bраньше\b') {
        'Назови условие и конкретную попытку, с которой игрок получит помощь.'
    }
}

if ($SelfTest) {
    $bad = @(
        'Баланс на телефоне пока не проверен.'
        'Не проверил баланс на Android.'
        'Получаемый урон постепенно снижается до 20% относительно обычного.'
        'Если игрок был близок к победе, помощь включается раньше.'
    )
    $good = @(
        'На телефоне я не проверял, успевает ли игрок уклоняться от более частых выстрелов.'
        'Урон снижается максимум на 20%. Вместо 100 единиц корабль получит 80.'
        'После двух поражений на одной волне помощь действует с третьей попытки.'
    )
    foreach ($sample in $bad) { if (@(Find-ReportAmbiguity $sample).Count -ne 1) { throw $sample } }
    foreach ($sample in $good) { if (Find-ReportAmbiguity $sample) { throw $sample } }
    'PASS 7/7'
    return
}
$issues = @(Find-ReportAmbiguity $Report)
if ($issues.Count) { throw ($issues -join ' ') }
'Известных шаблонов не найдено. Проверь смысл вручную.'
