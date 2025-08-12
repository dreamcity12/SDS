<?php
// رابط الـ Webhook كامل
$webhook_url = "https://discord.com/api/webhooks/1404648788466864169/ZXVTfLEcR0QPnbLoe9O80Y01K4PP8YHHlF3n4BIb8NDhgZSWmpqlfEsc5aTpVHDO-PjD";

// بيانات الطلب
$name    = $_POST['name'] ?? 'غير محدد';
$email   = $_POST['email'] ?? 'غير محدد';
$product = $_POST['product'] ?? 'غير محدد';

// تجهيز الرسالة
$data = [
    "content" => "**طلب جديد 🎉**\n".
                 "📦 المنتج: $product\n".
                 "👤 الاسم: $name\n".
                 "📧 الإيميل: $email"
];

// تحويل البيانات إلى JSON
$json_data = json_encode($data);

// تهيئة curl وإرسال الرسالة
$ch = curl_init($webhook_url);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-type: application/json']);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, $json_data);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);

echo "✅ تم إرسال الطلب إلى ديسكورد";
?>
