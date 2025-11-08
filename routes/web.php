<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('students');
})->name('home');


Route::get('/counter', function () {
    return Inertia::render('counter');
})->name('counter');

Route::get('/students', function () {
    return [
        ['id' => 1, 'name' => 'Ahmad Saifullah', 'idkelas' => 'XII TKJ 1'],
        ['id' => 2, 'name' => 'Dewi Lestari', 'idkelas' => 'XI TKJ 2'],
        ['id' => 2, 'name' => 'Dewi Lestari', 'idkelas' => 'XI TKJ 3'],
    ];
});
