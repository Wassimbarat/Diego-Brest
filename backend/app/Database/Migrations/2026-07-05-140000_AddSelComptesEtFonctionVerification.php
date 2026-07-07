<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class AddSelComptesEtFonctionVerification extends Migration
{
    public function up(): void
    {
        // 1. Colonne de sel par compte (32 caractères hexadécimaux = 16 octets aléatoires).
        //    NULL pour les comptes historiques hashés sans sel.
        $fields = $this->db->getFieldNames('comptes');
        if (! in_array('sel', $fields, true)) {
            $this->db->query('ALTER TABLE comptes ADD COLUMN sel CHAR(32) NULL DEFAULT NULL AFTER mot_de_passe');
        }

        // 2. Fonction de hashage utilisée à la fois par les triggers et par la
        //    vérification de connexion. COALESCE permet de vérifier aussi les
        //    comptes historiques sans sel (sel NULL => SHA2 du mot de passe seul).
        $this->db->query('DROP FUNCTION IF EXISTS fn_hash_mot_de_passe');
        $this->db->query(<<<'SQL'
CREATE FUNCTION fn_hash_mot_de_passe(p_sel VARCHAR(64), p_mot_de_passe VARCHAR(255))
RETURNS CHAR(64)
DETERMINISTIC
NO SQL
RETURN SHA2(CONCAT(COALESCE(p_sel, ''), p_mot_de_passe), 256)
SQL);

        // 3. Triggers salés : un sel aléatoire est généré à chaque définition de
        //    mot de passe en clair (longueur <> 64 = pas déjà un hash SHA-256).
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_insert');
        $this->db->query(<<<'SQL'
CREATE TRIGGER trg_comptes_hash_password_insert
BEFORE INSERT ON comptes
FOR EACH ROW
BEGIN
    IF NEW.mot_de_passe IS NOT NULL AND CHAR_LENGTH(NEW.mot_de_passe) <> 64 THEN
        SET NEW.sel = HEX(RANDOM_BYTES(16));
        SET NEW.mot_de_passe = fn_hash_mot_de_passe(NEW.sel, NEW.mot_de_passe);
    END IF;
END
SQL);

        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_update');
        $this->db->query(<<<'SQL'
CREATE TRIGGER trg_comptes_hash_password_update
BEFORE UPDATE ON comptes
FOR EACH ROW
BEGIN
    IF NEW.mot_de_passe IS NOT NULL
       AND NEW.mot_de_passe <> OLD.mot_de_passe
       AND CHAR_LENGTH(NEW.mot_de_passe) <> 64 THEN
        SET NEW.sel = HEX(RANDOM_BYTES(16));
        SET NEW.mot_de_passe = fn_hash_mot_de_passe(NEW.sel, NEW.mot_de_passe);
    END IF;
END
SQL);
    }

    public function down(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_insert');
        $this->db->query(<<<'SQL'
CREATE TRIGGER trg_comptes_hash_password_insert
BEFORE INSERT ON comptes
FOR EACH ROW
BEGIN
    IF NEW.mot_de_passe IS NOT NULL AND CHAR_LENGTH(NEW.mot_de_passe) <> 64 THEN
        SET NEW.mot_de_passe = SHA2(NEW.mot_de_passe, 256);
    END IF;
END
SQL);

        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_update');
        $this->db->query(<<<'SQL'
CREATE TRIGGER trg_comptes_hash_password_update
BEFORE UPDATE ON comptes
FOR EACH ROW
BEGIN
    IF NEW.mot_de_passe IS NOT NULL
       AND NEW.mot_de_passe <> OLD.mot_de_passe
       AND CHAR_LENGTH(NEW.mot_de_passe) <> 64 THEN
        SET NEW.mot_de_passe = SHA2(NEW.mot_de_passe, 256);
    END IF;
END
SQL);

        $this->db->query('DROP FUNCTION IF EXISTS fn_hash_mot_de_passe');
        $this->db->query('ALTER TABLE comptes DROP COLUMN sel');
    }
}
