<?php

namespace Tests\Feature;

use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_lists_projects(): void
    {
        Project::create([
            'name' => 'Roamly Atlas Redesign',
            'description' => 'Editorial layout refresh',
            'status' => 'active',
        ]);

        $response = $this->get(route('projects.index'));

        $response->assertStatus(200);
        $response->assertSee('Roamly Atlas Redesign');
    }

    public function test_it_creates_a_new_project(): void
    {
        $response = $this->post(route('projects.store'), [
            'name' => 'Offline Trail Maps',
            'description' => 'Downloadable vector maps for hikers',
            'status' => 'planned',
        ]);

        $response->assertRedirect(route('projects.index'));
        $response->assertSessionHas('success', 'Project created successfully.');

        $this->assertDatabaseHas('projects', [
            'name' => 'Offline Trail Maps',
            'status' => 'planned',
        ]);
    }

    public function test_it_updates_an_existing_project(): void
    {
        $project = Project::create([
            'name' => 'Initial Name',
            'description' => 'Initial description',
            'status' => 'planned',
        ]);

        $response = $this->put(route('projects.update', $project), [
            'name' => 'Updated Project Name',
            'description' => 'Updated description',
            'status' => 'completed',
        ]);

        $response->assertRedirect(route('projects.index'));
        $response->assertSessionHas('success', 'Project updated successfully.');

        $this->assertDatabaseHas('projects', [
            'id' => $project->id,
            'name' => 'Updated Project Name',
            'status' => 'completed',
        ]);
    }

    public function test_it_rejects_invalid_project_input(): void
    {
        $response = $this->post(route('projects.store'), [
            'name' => '',
            'status' => 'invalid-status',
        ]);

        $response->assertSessionHasErrors(['name', 'status']);
    }

    public function test_it_returns_404_for_nonexistent_project_id(): void
    {
        $this->get('/projects/999999/edit')->assertStatus(404);
        $this->put('/projects/999999', [
            'name' => 'Ghost',
            'status' => 'planned',
        ])->assertStatus(404);
    }
}
