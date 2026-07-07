<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateMessagesContact extends Migration
{
    public function up(): void
    {
        if (! $this->db->tableExists('messages_contact')) {
            $this->forge->addField([
                'id' => [
                    'type'           => 'INT',
                    'auto_increment' => true,
                ],
                'code_suivi' => [
                    'type'       => 'VARCHAR',
                    'constraint' => 20,
                    'null'       => true,
                ],
                'nom' => [
                    'type'       => 'VARCHAR',
                    'constraint' => 150,
                ],
                'email' => [
                    'type'       => 'VARCHAR',
                    'constraint' => 150,
                ],
                'telephone' => [
                    'type'       => 'VARCHAR',
                    'constraint' => 50,
                    'null'       => true,
                ],
                'sujet' => [
                    'type'       => 'VARCHAR',
                    'constraint' => 255,
                ],
                'message' => [
                    'type' => 'TEXT',
                ],
                'statut' => [
                    'type'       => "ENUM('nouveau','lu','traite')",
                    'default'    => 'nouveau',
                ],
                'reponse_admin' => [
                    'type' => 'TEXT',
                    'null' => true,
                ],
                'date_reponse' => [
                    'type' => 'DATETIME',
                    'null' => true,
                ],
                'date_envoi' => [
                    'type'    => 'DATETIME',
                    'default' => new RawSql('CURRENT_TIMESTAMP'),
                ],
            ]);

            $this->forge->addPrimaryKey('id');
            $this->forge->addUniqueKey('code_suivi');
            $this->forge->addKey('statut', false, false, 'idx_messages_statut');
            $this->forge->addKey('date_envoi', false, false, 'idx_messages_date');
            $this->forge->createTable('messages_contact', true, [
                'ENGINE' => 'InnoDB',
                'CHARACTER SET' => 'utf8mb4',
                'COLLATE' => 'utf8mb4_unicode_ci',
            ]);
        }

        if (! $this->triggerExists('trg_messages_contact_code_suivi')) {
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
    }

    public function down(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_messages_contact_code_suivi');
        $this->forge->dropTable('messages_contact', true);
    }

    private function triggerExists(string $name): bool
    {
        $row = $this->db->query(
            'SELECT COUNT(*) AS total FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = DATABASE() AND TRIGGER_NAME = ?',
            [$name],
        )->getRowArray();

        return (int) ($row['total'] ?? 0) > 0;
    }
}
