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

    // Provisional field names; align to ResearchForm.tsx before enabling the career frontend.
    $name = nexgen_field('fullName', 150, true);
    $email = nexgen_field('email', 190, true);
    nexgen_email_ok($email);
    $phone = nexgen_field('phone', 30, true);
    if (!preg_match('/^[0-9\s()+-]{7,30}$/', $phone)) nexgen_json(422, ['success' => false, 'message' => 'Enter a valid phone number.']);
    $location = nexgen_field('location', 150);
    $position = nexgen_field('positionApplied', 150);
    $experience = nexgen_field('experience', 100);
    $education = nexgen_field('education', 190);
    $linkedin = nexgen_field('linkedinUrl', 255);
    if ($linkedin && !filter_var($linkedin, FILTER_VALIDATE_URL)) nexgen_json(422, ['success' => false, 'message' => 'Enter a valid LinkedIn URL.']);
    $message = nexgen_field('message', 10000);
    $resume = nexgen_upload('resume', 'resumes', ['pdf','doc','docx'], 5 * 1024 * 1024);
    if (!$resume) nexgen_json(422, ['success' => false, 'message' => 'Please attach your resume (PDF, DOC or DOCX).']);
    $reference = nexgen_ref('NGA');

    $stmt = $conn->prepare('INSERT INTO career_applications (application_ref,full_name,email,phone,location,position_applied,experience,education,linkedin_url,message,resume_path,resume_original_name) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
    $resumePath = $resume['path'];
    $resumeOriginal = $resume['original'];
    $stmt->bind_param('ssssssssssss', $reference, $name, $email, $phone, $location, $position, $experience, $education, $linkedin, $message, $resumePath, $resumeOriginal);
    $stmt->execute();
    $stmt->close();

    $emailSent = false;
    try {
        $emailSent = nexgen_send_email('New career application: ' . $reference, [
            'Reference' => $reference, 'Full Name' => $name, 'Email' => $email,
            'Phone' => $phone, 'Location' => $location, 'Position' => $position,
            'Experience' => $experience, 'Education' => $education,
            'LinkedIn' => $linkedin, 'Message' => $message, 'Resume' => $resumeOriginal
        ], $email, $name);
    } catch (Throwable $mailError) {
        error_log('[career email] ' . $mailError->getMessage());
    }

    nexgen_json(201, ['success' => true, 'message' => 'Your application has been submitted.', 'reference' => $reference, 'email_sent' => $emailSent]);
} catch (Throwable $error) {
    error_log('[career] ' . $error->getMessage());
    nexgen_json(500, ['success' => false, 'message' => 'Unable to submit application. Check database and backend configuration.']);
}
