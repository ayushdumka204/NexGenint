<?php
declare(strict_types=1);

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
header('Content-Type: application/json; charset=UTF-8');

try {
    require_once dirname(__DIR__) . '/auth/db.php';
    require_once dirname(__DIR__) . '/config/config.php';
    nexgen_post_only();

    // React sends multipart/form-data because the form supports an attachment.
    $name = nexgen_field('fullName', 150, true);
    $email = nexgen_field('email', 190, true);
    nexgen_email_ok($email);
    $code = nexgen_field('countryCode', 8) ?? '+91';
    $phone = nexgen_field('phone', 30, true);
    if (!preg_match('/^[0-9\s()+-]{7,30}$/', $phone)) nexgen_json(422, ['success' => false, 'message' => 'Enter a valid phone number.']);
    $country = nexgen_field('country', 100);
    $state = nexgen_field('state', 120);
    $description = nexgen_field('projectDescription', 10000, false);
    $reference = nexgen_ref('NGC');

    $stmt = $conn->prepare('INSERT INTO contact_inquiries (inquiry_ref,full_name,email,country_code,phone,country,state,project_description) VALUES (?,?,?,?,?,?,?,?)');
    $stmt->bind_param('ssssssss', $reference, $name, $email, $code, $phone, $country, $state, $description);
    $stmt->execute();
    $stmt->close();

    $emailSent = false;
    try {
        $emailSent = nexgen_send_email('New research inquiry: ' . $reference, [
            'Reference' => $reference,
            'Full Name' => $name,
            'Email' => $email,
            'Phone' => $code . ' ' . $phone,
            'Country' => $country ?? 'Not provided',
            'State / City' => $state ?? 'Not provided',
            'Project Description' => $description ?? 'Not provided',
        ], $email, $name);
    } catch (Throwable $mailError) {
        error_log('[contact email] ' . $mailError->getMessage());
    }

    // DB save is authoritative. SMTP failure is reported separately to avoid duplicate resubmissions.
    nexgen_json(201, ['success' => true, 'message' => 'Your inquiry has been submitted.', 'reference' => $reference, 'email_sent' => $emailSent]);
} catch (Throwable $error) {
    error_log('[contact] ' . $error->getMessage());
    nexgen_json(500, ['success' => false, 'message' => 'Unable to submit inquiry: ' . $error->getMessage()]);
}
