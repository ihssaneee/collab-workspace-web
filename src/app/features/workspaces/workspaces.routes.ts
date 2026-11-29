import { Routes } from "@angular/router";
import {WorkspaceList} from "./pages/workspace-list/workspace-list";

export const workspacesRoutes: Routes = [
    {
        path: '',
        component: WorkspaceList,
    },
];