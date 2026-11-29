import { Component, inject, OnInit, signal } from '@angular/core';
import { WorkspaceApi } from '../../services/workspace-api';
import { Workspace } from '../../models/workspace.model';
import { LucidePlus } from '@lucide/angular';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInput } from '@spartan-ng/helm/input';
import { WorkspaceCard } from '../../components/workspace-card/workspace-card';

@Component({
  selector: 'app-workspace-list',
  imports: [LucidePlus, HlmButton, HlmInput, WorkspaceCard],
  templateUrl: './workspace-list.html',
  styleUrl: './workspace-list.css',
})
export class WorkspaceList implements OnInit {
  private readonly workspaceApi = inject(WorkspaceApi);


   readonly workspaces = signal<Workspace[]>([]);
  readonly isLoading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadWorkspaces();
  }

  loadWorkspaces(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.workspaceApi.getMyWorkspaces().subscribe({
      next: (workspaces) => {
        this.workspaces.set(workspaces);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.error.set(error.message);
        this.isLoading.set(false);
      },
    });
  }

}
