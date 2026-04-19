import { Injectable, computed, inject, signal } from '@angular/core';

import { UserProfile } from '../../domain/entities/user-profile.entity';
import { UserProfileFacade } from '../facades/user-profile.facade';

@Injectable()
export class LayoutUserViewModel {
  private readonly facade = inject(UserProfileFacade);

  private readonly profile = signal<UserProfile | null>(null);

  readonly username = computed(() => this.profile()?.username ?? '');

  readonly displayName = computed(() => {
    const p = this.profile();
    if (!p) return '';

    const nameParts = [p.fullName, p.lastName, p.secondLastName]
      .filter((v): v is string => !!v && v.trim().length > 0)
      .join(' ');

    const position = p.positionName ?? 'Por definir';

    return `${nameParts} - ${position}`;
  });

  async load(): Promise<void> {
    const profile = await this.facade.getProfile();
    this.profile.set(profile);
  }
}
