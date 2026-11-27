<?php
// EMAV Akademi – iletişim formu gönderici.
// Formdan gelen mesajı aşağıdaki adrese e-posta olarak iletir. Şifre veya ek hesap gerektirmez;
// hosting'in kendi posta sunucusunu (PHP mail) kullanır.

$ALICI    = 'egitim@emav.com.tr';          // mesajların düşeceği kutu
$GONDEREN = 'no-reply@emav.com.tr';      // alan adıyla aynı olmalı (spam'e düşmemesi için)

header('Content-Type: application/json; charset=utf-8');

function bitir($ok, $kod = 200) {
    http_response_code($kod);
    echo json_encode(['ok' => $ok]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') bitir(false, 405);

// Bot tuzağı: gizli alan doluysa sessizce başarılı say
if (!empty($_POST['website'])) bitir(true);

function temiz($v, $max = 200) {
    $v = trim(str_replace(["\r", "\n"], ' ', (string)$v));
    return mb_substr($v, 0, $max, 'UTF-8');
}

$ad     = temiz($_POST['ad'] ?? '');
$kurum  = temiz($_POST['kurum'] ?? '');
$eposta = temiz($_POST['eposta'] ?? '');
$tel    = temiz($_POST['tel'] ?? '', 40);
$hizmet = temiz($_POST['hizmet'] ?? '');
$mesaj  = mb_substr(trim((string)($_POST['mesaj'] ?? '')), 0, 5000, 'UTF-8');

if ($ad === '' || $mesaj === '' || !filter_var($eposta, FILTER_VALIDATE_EMAIL)) bitir(false, 422);

$konu = 'Web sitesi iletişim talebi - ' . ($kurum !== '' ? $kurum : $ad);
$govde = "Ad Soyad: $ad\nKurum: " . ($kurum ?: '-') . "\nTelefon: " . ($tel ?: '-') . "\nE-posta: $eposta\nİlgilenilen hizmet: $hizmet\n\n$mesaj\n\n--\nBu mesaj www.emav.com.tr iletişim formundan gönderildi.";

$basliklar = [
    'From: EMAV Web Formu <' . $GONDEREN . '>',
    'Reply-To: ' . $eposta,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$ok = @mail($ALICI, '=?UTF-8?B?' . base64_encode($konu) . '?=', $govde, implode("\r\n", $basliklar), '-f' . $GONDEREN);
bitir((bool)$ok, $ok ? 200 : 500);
