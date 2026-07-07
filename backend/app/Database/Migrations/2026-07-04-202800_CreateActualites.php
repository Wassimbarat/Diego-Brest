<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateActualites extends Migration
{
    public function up(): void
    {
        if ($this->db->tableExists('actualites')) {
            return;
        }

        $this->forge->addField([
            'id' => [
                'type'           => 'INT',
                'auto_increment' => true,
            ],
            'titre' => [
                'type'       => 'VARCHAR',
                'constraint' => 255,
            ],
            'slug' => [
                'type'       => 'VARCHAR',
                'constraint' => 255,
            ],
            'resume' => [
                'type' => 'TEXT',
                'null' => true,
            ],
            'contenu' => [
                'type' => 'LONGTEXT',
            ],
            'image' => [
                'type'       => 'VARCHAR',
                'constraint' => 255,
                'null'       => true,
            ],
            'date_publication' => [
                'type' => 'DATE',
                'null' => true,
            ],
            'est_publie' => [
                'type'       => 'TINYINT',
                'constraint' => 1,
                'default'    => 1,
            ],
            'date_creation' => [
                'type'    => 'DATETIME',
                'default' => new RawSql('CURRENT_TIMESTAMP'),
            ],
        ]);

        $this->forge->addPrimaryKey('id');
        $this->forge->addUniqueKey('slug');
        $this->forge->addKey('slug', false, false, 'idx_actualites_slug');
        $this->forge->addKey('est_publie', false, false, 'idx_actualites_publie');
        $this->forge->addKey('date_publication', false, false, 'idx_actualites_date');
        $this->forge->createTable('actualites', true, [
            'ENGINE' => 'InnoDB',
            'CHARACTER SET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('actualites', true);
    }
}
