<?php

require_once __DIR__ . "/../../middleware/cors.php";
require_once __DIR__ . "/../../middleware/visitor.php";
require_once __DIR__ . "/../../config/connection.php";

$id = $_POST["id"] ?? "";

if (empty($id)) {
    echo json_encode(["success" => false, "message" => "Todo ID is required."]);
} else {
    $safeId = Database::escape($id);
    $safeVisitorDbId = (int)$visitorDbId;

    Database::iud("DELETE FROM `todos` WHERE `id`='".$safeId."' AND `visitor_db_id`='".$safeVisitorDbId."'");
    
    echo json_encode(["success" => true]);
}
