<?php

use App\Events\TaskAdded;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/tasks', function(){
    return Task::all();
});

Route::post('/tasks', function(Request $request){
    $task = Task::create(['name' => $request->name]);
    broadcast(new TaskAdded($task));
    return $task;
});
