'use client';

import { profileCopy } from '../../../shared/content/profile';
import { supabaseModeCopy as copy } from '../../../shared/content/supabase-mode';
import { initialsOf, unnamedLabel } from '../../../shared/review-loop/supabase-mapping';
import { roleNames, toAdminRole, type AdminRoleId } from '../../../shared/content/permissions';
import { useAuth } from './authStore';

export type Identity = {
  initials: string;
  name: string;
  role: string;
  status: string;
  // Phase B1: the role the permission matrix uses. Supabase mode reads the stored legacy
  // value through legacyRoleMap; sample mode shows the Super Admin view.
  adminRole: AdminRoleId | null;
  // Stable id for "is this me" checks (sample mode uses a fixed sample id)
  id: string;
};

// Phase 3: the sample role label is read from the sample role, so the two always match
const sampleRole: AdminRoleId = 'super_admin';
const sampleIdentity: Identity = {
  initials: profileCopy.initials,
  name: profileCopy.name,
  role: roleNames[sampleRole],
  // PR #32: no status line in the demo (the sidebar note says it is a demo)
  status: '',
  adminRole: sampleRole,
  id: 'sample-me',
};

// Phase A2: who the Profile card and panel show. Sample mode: the Phase A1 sample identity.
// Supabase mode: the signed-in member's name, role and workspace.
export function useIdentity(): Identity {
  const auth = useAuth();
  if (auth.status === 'sample') return sampleIdentity;
  if (auth.status !== 'signed-in') {
    return { initials: initialsOf(unnamedLabel), name: unnamedLabel, role: '', status: copy.session.checking, adminRole: null, id: '' };
  }
  const role = auth.membership ? copy.profile.roleLabels[auth.membership.role] ?? auth.membership.role : '';
  return {
    initials: initialsOf(auth.name || auth.email),
    name: auth.name || auth.email,
    role,
    status: auth.membership ? copy.profile.status(auth.membership.workspaceName) : copy.session.noAccess.title,
    adminRole: toAdminRole(auth.membership?.role),
    id: auth.userId,
  };
}
