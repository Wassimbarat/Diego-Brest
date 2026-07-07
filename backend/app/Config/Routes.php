<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->get('/', 'Home::index');

$routes->group('api', static function (RouteCollection $routes): void {
    $routes->get('ping', static function () {
        return service('response')->setJSON([
            'status'  => 'ok',
            'message' => 'API OK',
        ]);
    });

    $routes->post('auth/login', 'Api\Auth::login');
    $routes->post('auth/logout', 'Api\Auth::logout');
    $routes->get('auth/me', 'Api\Auth::me');

    $routes->get('actualites', 'Api\Actualites::index');
    $routes->get('actualites/(:segment)', 'Api\Actualites::show/$1');
    $routes->post('contact', 'Api\Contact::create');
    $routes->get('contact/suivi/(:segment)', 'Api\Contact::suivi/$1');

    $routes->get('admin/contact/messages', 'Api\Admin\ContactMessages::index');
    $routes->get('admin/contact/messages/(:num)', 'Api\Admin\ContactMessages::show/$1');
    $routes->match(['POST', 'PATCH', 'PUT'], 'admin/contact/messages/(:num)', 'Api\Admin\ContactMessages::update/$1');
});
