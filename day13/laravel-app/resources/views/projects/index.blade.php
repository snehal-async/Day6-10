@extends('layouts.app')

@section('title', 'All Projects')

@section('content')
    <div class="header-row">
        <div>
            <h1>Projects</h1>
            <p class="subtitle">Manage and track active, planned, and completed initiatives.</p>
        </div>
        <span class="subtitle">{{ $projects->count() }} {{ Str::plural('project', $projects->count()) }}</span>
    </div>

    <div class="card" style="padding: 0;">
        @if ($projects->isEmpty())
            <div style="padding: 48px 24px; text-align: center;">
                <p style="margin: 0 0 16px; color: var(--muted);">No projects have been created yet.</p>
                <a href="{{ route('projects.create') }}" class="btn btn-primary">Create your first project</a>
            </div>
        @else
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Updated</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($projects as $project)
                            <tr>
                                <td>#{{ $project->id }}</td>
                                <td style="font-weight: 600;">{{ $project->name }}</td>
                                <td style="color: var(--muted); max-width: 360px;">
                                    {{ $project->description ?: '—' }}
                                </td>
                                <td>
                                    <span class="badge badge-{{ $project->status }}">
                                        {{ $project->status }}
                                    </span>
                                </td>
                                <td style="color: var(--muted); white-space: nowrap;">
                                    {{ $project->updated_at->format('M d, Y') }}
                                </td>
                                <td>
                                    <a href="{{ route('projects.edit', $project) }}" class="btn btn-secondary" style="padding: 6px 12px; font-size: 13px;">
                                        Edit
                                    </a>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif
    </div>
@endsection
