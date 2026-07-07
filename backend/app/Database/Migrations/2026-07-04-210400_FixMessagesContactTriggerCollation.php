<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class FixMessagesContactTriggerCollation extends Migration
{
    public function up(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_messages_contact_code_suivi');
        $this->db->query(<<<'SQL'
CREATE TRIGGER trg_messages_contact_code_suivi
BEFORE INSERT ON messages_contact
FOR EACH ROW
BEGIN
    DECLARE v_code VARCHAR(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    DECLARE v_exists INT DEFAULT 1;

    WHILE v_exists > 0 DO
        SET v_code = UPPER(SUBSTRING(MD5(CONCAT(UUID(), RAND())), 1, 20));

        SELECT COUNT(*)
        INTO v_exists
        FROM messages_contact
        WHERE code_suivi = v_code;
    END WHILE;

    SET NEW.code_suivi = v_code;
END
SQL);
    }

    public function down(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_messages_contact_code_suivi');
    }
}
