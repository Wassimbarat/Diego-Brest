<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

/**
 * Abandon du hashage SHA-256 salé côté MySQL (triggers + colonne sel) au
 * profit de password_hash() côté PHP (bcrypt). Le sel est intégré au hash :
 * plus de colonne dédiée, plus de trigger, et une écriture directe dans la
 * table ne peut plus désynchroniser sel et hash.
 *
 * Les anciens hashes SHA-256 deviennent invérifiables : le compte de
 * démonstration est re-hashé ici ; tout autre compte devra recevoir un
 * nouveau mot de passe via password_hash().
 */
class PasserAuxMotsDePasseBcrypt extends Migration
{
    public function up(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_insert');
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_update');
        $this->db->query('DROP FUNCTION IF EXISTS fn_hash_mot_de_passe');

        if (in_array('sel', $this->db->getFieldNames('comptes'), true)) {
            $this->db->query('ALTER TABLE comptes DROP COLUMN sel');
        }

        $this->db->table('comptes')
            ->where('email', 'membre@diego-brest.fr')
            ->update(['mot_de_passe' => password_hash('Diego2026!', PASSWORD_DEFAULT)]);
    }

    public function down(): void
    {
        // Retour au schéma SHA-256 salé par triggers (état de la migration
        // AddSelComptesEtFonctionVerification).
        if (! in_array('sel', $this->db->getFieldNames('comptes'), true)) {
            $this->db->query('ALTER TABLE comptes ADD COLUMN sel CHAR(32) NULL DEFAULT NULL AFTER mot_de_passe');
        }

        $this->db->query('DROP FUNCTION IF EXISTS fn_hash_mot_de_passe');
        $this->db->query(<<<'SQL'
CREATE FUNCTION fn_hash_mot_de_passe(p_sel VARCHAR(64), p_mot_de_passe VARCHAR(255))
RETURNS CHAR(64)
DETERMINISTIC
NO SQL
RETURN SHA2(CONCAT(COALESCE(p_sel, ''), p_mot_de_passe), 256)
SQL);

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

        // Re-hashage du compte de démonstration par le trigger (valeur en clair).
        $this->db->table('comptes')
            ->where('email', 'membre@diego-brest.fr')
            ->update(['mot_de_passe' => 'Diego2026!']);
    }
}
