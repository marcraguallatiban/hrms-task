<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $isAdmin = $user->hasRole('admin');

        if ($isAdmin) {
            $stats = [
                'totalTasks' => Task::count(),
                'totalUsers' => User::role('employee')->count(),
                'completedTasks' => Task::where('status', 'completed')->count(),
                'pendingTasks' => Task::where('status', 'pending')->count(),
            ];
        } else {
            $stats = [
                'myTasks' => $user->tasks()->count(),
                'myCompleted' => $user->tasks()->where('status', 'completed')->count(),
                'myInProgress' => $user->tasks()->where('status', 'in_progress')->count(),
            ];
        }

        return Inertia::render('Dashboard', [
            'stats' => $stats,
        ]);
    }
}
