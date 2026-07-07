<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class RetablirHashageSqlComptes extends Migration
{
    public function up(): void
    {
        if (! $this->db->tableExists('comptes')) {
            return;
        }

        $fields = $this->db->getFieldNames('comptes');
        if (! in_array('sel', $fields, true)) {
            $this->db->query('ALTER TABLE comptes ADD COLUMN sel CHAR(32) NULL DEFAULT NULL AFTER mot_de_passe');
        }

        $this->creerFonctionHash();
        $this->convertirMotsDePasseExistants();
        $this->creerTriggersHash();
    }

    public function down(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_insert');
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_update');

        $this->db->table('comptes')
            ->where('email', 'membre@diego-brest.fr')
            ->update(['mot_de_passe' => password_hash('Diego2026!', PASSWORD_DEFAULT)]);

        $this->db->query('DROP FUNCTION IF EXISTS fn_hash_mot_de_passe');

        if (in_array('sel', $this->db->getFieldNames('comptes'), true)) {
            $this->db->query('ALTER TABLE comptes DROP COLUMN sel');
        }
    }

    private function creerFonctionHash(): void
    {
        $this->db->query('DROP FUNCTION IF EXISTS fn_hash_mot_de_passe');
        $this->db->query(<<<'SQL'
CREATE FUNCTION fn_hash_mot_de_passe(p_sel VARCHAR(64), p_mot_de_passe VARCHAR(255))
RETURNS CHAR(64)
DETERMINISTIC
NO SQL
RETURN SHA2(CONCAT(COALESCE(p_sel, ''), p_mot_de_passe), 256)
SQL);
    }

    private function convertirMotsDePasseExistants(): void
    {
        $comptes = $this->db->table('comptes')
            ->select('id, email, mot_de_passe, sel')
            ->get()
            ->getResultArray();

        foreach ($comptes as $compte) {
            $hashStocke = (string) ($compte['mot_de_passe'] ?? '');

            if ($this->estSha256($hashStocke)) {
                continue;
            }

            if ($this->estHashPhp($hashStocke)) {
                if (
                    ($compte['email'] ?? '') === 'membre@diego-brest.fr'
                    && password_verify('Diego2026!', $hashStocke)
                ) {
                    $this->remplacerParHashSale((int) $compte['id'], 'Diego2026!');
                }

                continue;
            }

            $this->remplacerParHashSale((int) $compte['id'], $hashStocke);
        }
    }

    private function creerTriggersHash(): void
    {
        $this->db->query('DROP TRIGGER IF EXISTS trg_comptes_hash_password_insert');
        $this->db->query(<<<'SQL'
CREATE TRIGGER trg_comptes_hash_password_insert
BEFORE INSERT ON comptes
FOR EACH ROW
BEGIN
    IF NEW.mot_de_passe IS NOT NULL THEN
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
       AND NEW.mot_de_passe <> OLD.mot_de_passe THEN
        SET NEW.sel = HEX(RANDOM_BYTES(16));
        SET NEW.mot_de_passe = fn_hash_mot_de_passe(NEW.sel, NEW.mot_de_passe);
    END IF;
END
SQL);
    }

    private function remplacerParHashSale(int $compteId, string $motDePasse): void
    {
        $sel = strtoupper(bin2hex(random_bytes(16)));

        $this->db->table('comptes')
            ->where('id', $compteId)
            ->update([
                'sel'          => $sel,
                'mot_de_passe' => hash('sha256', $sel . $motDePasse),
            ]);
    }

    private function estSha256(string $valeur): bool
    {
        return preg_match('/\A[0-9a-fA-F]{64}\z/', $valeur) === 1;
    }

    private function estHashPhp(string $valeur): bool
    {
        $info = password_get_info($valeur);

        return ($info['algoName'] ?? 'unknown') !== 'unknown';
    }
}
