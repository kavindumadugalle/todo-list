<?php

require_once __DIR__ . "/../../middleware/cors.php";
require_once __DIR__ . "/../../middleware/visitor.php";
require_once __DIR__ . "/../../config/connection.php";

$safeVisitorDbId = (int)$visitorDbId;

$rs = Database::search("SELECT * FROM `todos` WHERE `visitor_db_id`='".$safeVisitorDbId."' ORDER BY `created_at` DESC");
$todos = [];

while ($row = $rs->fetch_assoc()) {
    $todos[] = $row;
}

echo json_encode($todos);
