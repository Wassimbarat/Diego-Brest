<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\Db_model;
use CodeIgniter\HTTP\ResponseInterface;

class Actualites extends BaseController
{
    public function index(): ResponseInterface
    {
        $limit = (int) ($this->request->getGet('limit') ?? 6);
        $limit = max(1, min($limit, 24));

        $actualites = model(Db_model::class)->actualitesPubliees($limit);

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => $actualites,
        ]);
    }

    public function show(string $slug): ResponseInterface
    {
        $actualite = model(Db_model::class)->actualiteParSlug($slug);

        if ($actualite === null) {
            return $this->response->setStatusCode(404)->setJSON([
                'status'  => 'error',
                'message' => 'Cette actualité est introuvable.',
            ]);
        }

        return $this->response->setJSON([
            'status' => 'ok',
            'data'   => $actualite,
        ]);
    }
}
