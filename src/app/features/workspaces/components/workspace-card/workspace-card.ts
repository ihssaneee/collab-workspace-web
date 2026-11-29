import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago-pipe';

import { Workspace } from '../../models/workspace.model';

@Component({
  selector: 'app-workspace-card',
  imports: [HlmCardImports, HlmBadgeImports, CommonModule, TimeAgoPipe],
  templateUrl: './workspace-card.html',
  styleUrl: './workspace-card.css',
})
export class WorkspaceCard {
  workspace = input.required<Workspace>();
}
