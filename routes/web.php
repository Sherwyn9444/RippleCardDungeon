<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    // return Inertia::render('Welcome', [
    //     'canLogin' => Route::has('login'),
    //     'canRegister' => Route::has('register'),
    //     'laravelVersion' => Application::VERSION,
    //     'phpVersion' => PHP_VERSION,
    // ]);
    return redirect()->route('login');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/admin/users', function () { return Inertia::render('Admin/Users/Dashboard'); })->name('admin.users');
    Route::get('/admin/character', function () { return Inertia::render('Admin/Characters/Dashboard'); })->name('admin.character');
    Route::get('/admin/event', function () { return Inertia::render('Admin/Events/Dashboard'); })->name('admin.event');


    Route::resource('characters', \App\Http\Controllers\CharacterController::class);
    Route::resource('players', \App\Http\Controllers\PlayerController::class);
    Route::resource('events', \App\Http\Controllers\EventController::class);
    Route::resource('floors', \App\Http\Controllers\FloorController::class);
    Route::resource('users', \App\Http\Controllers\UserController::class);
});

require __DIR__.'/auth.php';
