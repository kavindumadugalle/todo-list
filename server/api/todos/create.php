<?php

require_once __DIR__ . "/../../middleware/cors.php";
require_once __DIR__ . "/../../middleware/visitor.php";
require_once __DIR__ . "/../../config/connection.php";

$title = $_POST["title"] ?? "";
$description = $_POST["description"] ?? "";

if (empty($title)) {
    echo json_encode(["success" => false, "message" => "Title is required."]);
} else {
    $safeVisitorDbId = (int)$visitorDbId;
    $safeTitle = Database::escape($title);
    $safeDescription = Database::escape($description);

    $createdAt = (new DateTime("now", new DateTimeZone("Asia/Colombo")))->format("Y-m-d H:i:s");

    Database::iud("INSERT INTO `todos` (`visitor_db_id`, `title`, `description`, `completed`, `created_at`)
     VALUES ('".$safeVisitorDbId."', '".$safeTitle."', '".$safeDescription."', '0', '".$createdAt."')");

    echo json_encode(["success" => true]);
}
