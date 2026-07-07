<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class ActualiteSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            [
                'titre'            => 'Repas malgache annuel : une salle comble et un grand merci',
                'slug'             => 'repas-malgache-2026',
                'resume'           => "Romazava, achards et musique malgache : l'édition 2026 du repas annuel a réuni adhérents et sympathisants au profit des actions santé dans la région d'Antsiranana.",
                'contenu'          => "L'édition 2026 du repas malgache annuel s'est tenue dans une ambiance chaleureuse. Les bénéfices financeront la remise en état d'un dispensaire de la région DIANA. Merci aux bénévoles, aux cuisiniers et à tous les participants !",
                'image'            => '/scenes/02-presentation.jpg',
                'date_publication' => '2026-06-14',
                'est_publie'       => 1,
            ],
            [
                'titre'            => 'Du matériel médical en route vers les CSB du Grand Nord',
                'slug'             => 'envoi-materiel-medical-csb-2026',
                'resume'           => "Un nouveau conteneur de matériel médical et paramédical, préparé avec le CHU de Brest, est parti pour les centres de santé de base de la province d'Antsiranana.",
                'contenu'          => "Dans le cadre de la convention avec le Conseil Général de la Santé de Diego et le CHU de Brest, l'association a préparé un envoi de matériel destiné aux hôpitaux et dispensaires de la province. Lits, consommables et petit équipement rejoindront les CSB partenaires.",
                'image'            => '/scenes/03-missions.jpg',
                'date_publication' => '2026-05-02',
                'est_publie'       => 1,
            ],
            [
                'titre'            => 'Des panneaux solaires pour un dispensaire de brousse',
                'slug'             => 'panneaux-solaires-dispensaire-2026',
                'resume'           => "L'électrification solaire se poursuit : un nouveau dispensaire dispose désormais d'un éclairage fiable et d'un réfrigérateur pour les vaccins.",
                'contenu'          => "Grâce aux dons et au travail des techniciens formés par l'association, un dispensaire de la région bénéficie désormais d'une installation solaire complète : éclairage des salles de soins et conservation des vaccins au froid.",
                'image'            => '/scenes/04-histoire.jpg',
                'date_publication' => '2026-03-21',
                'est_publie'       => 1,
            ],
            [
                'titre'            => 'Collecte de manuels scolaires : les écoles disent merci',
                'slug'             => 'collecte-manuels-scolaires-2026',
                'resume'           => "Des cartons de manuels et de fournitures scolaires collectés en Bretagne ont été distribués dans les écoles de la région d'Antsiranana.",
                'contenu'          => "La collecte organisée cet hiver a permis d'envoyer des manuels, cahiers et fournitures aux écoles partenaires. Une partie du lot a également rejoint le fonds de la bibliothèque universitaire d'Antsiranana.",
                'image'            => '/scenes/01-accueil.jpg',
                'date_publication' => '2026-01-17',
                'est_publie'       => 1,
            ],
            [
                'titre'            => "Retrouvez-nous au Marché de la Solidarité Internationale",
                'slug'             => 'marche-solidarite-internationale-2025',
                'resume'           => "L'association tiendra son stand au marché brestois de la Solidarité Internationale : artisanat, informations et rencontres avec les bénévoles.",
                'contenu'          => "Comme chaque année, Diego Brest participe au Marché de la Solidarité Internationale à Brest. Venez découvrir l'artisanat malgache, échanger avec les bénévoles et soutenir les projets en cours.",
                'image'            => '/scenes/02-presentation.jpg',
                'date_publication' => '2025-11-22',
                'est_publie'       => 1,
            ],
            [
                'titre'            => 'Brouillon : bilan des parrainages (à compléter)',
                'slug'             => 'brouillon-bilan-parrainages',
                'resume'           => 'Article en cours de rédaction — non visible sur le site.',
                'contenu'          => 'Contenu à rédiger.',
                'image'            => null,
                'date_publication' => null,
                'est_publie'       => 0,
            ],
        ];

        $builder = $this->db->table('actualites');

        foreach ($rows as $row) {
            $exists = $builder->where('slug', $row['slug'])->countAllResults(false) > 0;
            $builder->resetQuery();
            if (! $exists) {
                $builder->insert($row);
            }
        }
    }
}
