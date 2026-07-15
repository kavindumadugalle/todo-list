<?php

require_once __DIR__ . "/../../middleware/cors.php";
require_once __DIR__ . "/../../middleware/visitor.php";
require_once __DIR__ . "/../../config/connection.php";

$id = $_POST["id"] ?? "";
$title = $_POST["title"] ?? null;
$description = $_POST["description"] ?? null;

if (empty($id)) {
    echo json_encode(["success" => false, "message" => "Todo ID is required."]);
} else {
    $safeId = Database::escape($id);
    $safeVisitorDbId = (int)$visitorDbId;

    $rs = Database::search("SELECT * FROM `todos` WHERE `id`='".$safeId."' AND `visitor_db_id`='".$safeVisitorDbId."'");
    
    if ($rs->num_rows == 1) {
        $todo = $rs->fetch_assoc();
        
        if ($title !== null) {
            $safeTitle = Database::escape($title);
            $safeDescription = Database::escape($description);

            Database::iud("UPDATE `todos` SET `title`='".$safeTitle."', `description`='".$safeDescription."' WHERE `id`='".$safeId."' AND `visitor_db_id`='".$safeVisitorDbId."'");
            
            echo json_encode([
                "success" => true, 
                "completed" => (int)$todo["completed"],
                "title" => $title,
                "description" => $description
            ]);
        } else {
            $newStatus = $todo["completed"] == 0 ? 1 : 0;
            Database::iud("UPDATE `todos` SET `completed`='".$newStatus."' WHERE `id`='".$safeId."' AND `visitor_db_id`='".$safeVisitorDbId."'");
            
            echo json_encode([
                "success" => true, 
                "completed" => $newStatus,
                "title" => $todo["title"],
                "description" => $todo["description"]
            ]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Todo not found."]);
    }
}
