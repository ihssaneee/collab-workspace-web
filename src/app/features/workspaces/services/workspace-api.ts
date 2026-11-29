import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import {
  Workspace,
  CreateWorkspaceRequest,
  UpdateWorkspaceRequest,
} from '../models/workspace.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkspaceApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.api}/workspaces`;

  getMyWorkspaces(): Observable<Workspace[]> {
    return this.http.get<Workspace[]>(`${this.apiUrl}/my-workspaces`);
  }

  createWorkspace(request: CreateWorkspaceRequest): Observable<Workspace> {
    return this.http.post<Workspace>(`${this.apiUrl}`, request);
  }

  updateWorkspace(workspaceId: string, request: UpdateWorkspaceRequest): Observable<Workspace> {
    return this.http.put<Workspace>(`${this.apiUrl}/${workspaceId}`, request);
  }

  deleteWorkspace(workspaceId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${workspaceId}`);
  }

  getWorkspaceById(workspaceId: string): Observable<Workspace> {
    return this.http.get<Workspace>(`${this.apiUrl}/${workspaceId}`);
  }
}
