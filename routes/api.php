<?php

use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ProfileController;
use App\Http\Controllers\API\TaskController;
use App\Http\Controllers\API\UserController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout']); // Move logout outside auth middleware

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/users', [UserController::class, 'index']);
    
    Route::get('/profile/{id}', [ProfileController::class, 'show']);
    Route::patch('/profile/{id}', [ProfileController::class, 'update']);
    
    Route::get('/my-tasks/{userId}', [TaskController::class, 'getUserTasks']);
    Route::patch('/tasks/{id}/status', [TaskController::class, 'updateStatus']);
    
    Route::middleware('role:admin')->group(function () {
        Route::get('/tasks', [TaskController::class, 'index']);
        Route::post('/tasks', [TaskController::class, 'store']);
    });
});