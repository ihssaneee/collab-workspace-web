export interface Workspace{
    id: string;
    name: string;
    ownerId: string;
    currentUserRole: WorkspaceMemberRole;
    createdAt: Date;
    updatedAt: Date;
    members: MemberNickname[];
    totalMembers: number;
}

export interface CreateWorkspaceRequest{
    name: string;
}

export interface UpdateWorkspaceRequest{
    name: string;
}

export interface MemberNickname{
    id: string;
    nickname: string;
}
   


export enum WorkspaceMemberRole{
    OWNER = 'OWNER',
    MEMBER = 'MEMBER',
    EDITOR = 'EDITOR',
}