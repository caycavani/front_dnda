// import { ChangeDetectionStrategy, Component } from '@angular/core';

// @Component({
//   selector: 'app-correspondence-create',
//   imports: [],
//   templateUrl: './correspondence-create.html',
//   styleUrl: './correspondence-create.scss',
//   changeDetection: ChangeDetectionStrategy.OnPush,
// })
// export class CorrespondenceCreate implements OnInit {
//   private dialogRef = inject(DialogRef<UserModel | null>);
//   private fb = inject(FormBuilder);
//   private userService = inject(UserService);
//   private userRoleSerivce = inject(UserRoleService);
//   private dependencyService = inject(DependencyService);
//   private roleService = inject(RoleService);
//   private countryService = inject(CountryService);
//   public validation = inject(ValidationService);
//   user = inject(DIALOG_DATA) as UserModel | null;
//   dependencies: DependencyModel[] = [];
//   roles: RoleModel[] = [];
//   countries: CountryModel[] = [];
//   validationMessages = AUTH_VALIDATION_MESSAGES;
//   isSubmitting = false;

//   form = this.fb.group({
//     fullName: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
//     lastName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
//     secondLastName: ['', [Validators.maxLength(100)]],
//     userName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
//     password: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
//     email: ['', [Validators.required, Validators.email]],
//     countryId: ['', [Validators.required]],
//     dependencyId: ['', [Validators.required]],
//     roleId: ['', [Validators.required]],
//     status: ['1'],
//     expirationDate: [new Date().toISOString()],
//   });
//   ngOnInit(): void {
//     this.loadData();
//   }
//   loadData() {
//     this.dependencyService.getAll().subscribe((d) => (this.dependencies = d));
//     this.countryService.getAll().subscribe((c) => (this.countries = c));
//     this.roleService.getAll().subscribe((r) => (this.roles = r.content));
//   }
//   cancel() {
//     this.dialogRef.close(null);
//   }
//   onSubmit() {
//     if (this.form.invalid || this.isSubmitting) {
//       this.form.markAllAsTouched();
//       return;
//     }

//     this.isSubmitting = true;

//     this.createUserWithOptionalRole().subscribe({
//       next: (createdUser) => {
//         this.isSubmitting = false;
//         this.dialogRef.close(createdUser);
//       },
//       error: (err) => {
//         this.isSubmitting = false;
//         this.handleError(err);
//       },
//     });
//   }

//   private createUserWithOptionalRole() {
//     const roleId = this.form.value.roleId;
//     const userRequest = this.buildUserRequest();
//     console.log('request del front:', userRequest);
//     return this.userService.add(userRequest).pipe(
//       tap((createdUser) => {
//         console.log('RESPONSE del backend:', createdUser);
//         console.log('ID del usuario:', createdUser.id);
//       }),
//       switchMap((createdUser) =>
//         roleId
//           ? this.assignRole(createdUser.id, roleId).pipe(map(() => createdUser))
//           : of(createdUser)
//       )
//     );
//   }
//   private assignRole(userId: number, roleId: string) {
//     console.log(userId);
//     console.log(roleId);
//     const userRole: UserRoleUpsertDto = { UserId: userId, RolId: Number(roleId), State: true };
//     return this.userRoleSerivce.add(userRole);
//   }

//   private buildUserRequest(): UserUpsertRequest {
//     const v = this.form.getRawValue();
//     return {
//       fullName: v.fullName ?? '',
//       lastName: v.lastName ?? '',
//       secondLastName: v.secondLastName ?? null,
//       username: v.userName ?? '',
//       password: v.password ?? '',
//       email: v.email ?? '',
//       countryId: v.countryId ? Number(v.countryId) : null,
//       dependencyId: v.dependencyId ? Number(v.dependencyId) : null,
//       status: v.status ? Number(v.status) : null,
//       expirationDate: v.expirationDate ?? null,
//     };
//   }
//   private handleError(err: unknown) {
//     alert('Error al crear el usuario o asignar rol');
//     console.error(err);
//   }
// }
