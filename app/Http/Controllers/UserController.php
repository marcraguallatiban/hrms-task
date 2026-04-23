<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $users = User::role('employee')
            ->withCount('tasks')
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'avatar' => $user->avatar_url,
                    'roles' => $user->getRoleNames(),
                    'tasks_count' => $user->tasks_count,
                ];
            });

        return Inertia::render('Users/Index', [
            'users' => $users,
        ]);
    }
}
