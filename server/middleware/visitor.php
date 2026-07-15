<?php

require_once __DIR__ . "/../config/connection.php";

$visitorId = $_COOKIE["visitor_id"] ?? "";

if (empty($visitorId)) {
    $visitorId = bin2hex(random_bytes(16));
    setcookie("visitor_id", $visitorId, time() + (3600 * 24 * 30), "/");
}

$safeVisitorId = Database::escape($visitorId);

$visitorCheck = Database::search("SELECT `id` FROM `visitors` WHERE `visitor_id` = '".$safeVisitorId."'");

if ($visitorCheck->num_rows == 0) {
    $createdAt = (new DateTime("now", new DateTimeZone("Asia/Colombo")))->format("Y-m-d H:i:s");
    Database::iud("INSERT INTO `visitors` (`visitor_id`, `created_at`) VALUES ('".$safeVisitorId."', '".$createdAt."')");
    $visitorDbId = Database::$connection->insert_id;
} else {
    $row = $visitorCheck->fetch_assoc();
    $visitorDbId = (int)$row["id"];
}
