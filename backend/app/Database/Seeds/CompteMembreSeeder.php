<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class CompteMembreSeeder extends Seeder
{
    /**
     * Compte de demonstration : membre@diego-brest.fr / Diego2026!
     * Idempotent : cree le compte s'il manque, sinon repose simplement le mot
     * de passe. Le trigger SQL genere le sel et le hash.
     */
    public function run(): void
    {
        $existant = $this->db->table('comptes')
            ->select('id')
            ->where('email', 'membre@diego-brest.fr')
            ->get()
            ->getRowArray();

        if ($existant) {
            $this->db->table('comptes')
                ->where('id', (int) $existant['id'])
                ->update(['mot_de_passe' => 'Diego2026!', 'actif' => 1]);

            return;
        }

        $this->db->table('comptes')->insert([
            'email'        => 'membre@diego-brest.fr',
            'mot_de_passe' => 'Diego2026!',
            'role'         => 'membre',
            'actif'        => 1,
        ]);

        $compteId = (int) $this->db->insertID();

        $this->db->table('profils')->insert([
            'compte_id' => $compteId,
            'nom'       => 'Randrianasolo',
            'prenom'    => 'Voahirana',
            'ville'     => 'Brest',
            'pays'      => 'France',
            'fonction'  => 'Membre adhérente',
        ]);
    }
}
