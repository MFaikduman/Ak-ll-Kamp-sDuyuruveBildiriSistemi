export enum UserRole {
  Student = "Student",
  Teacher = "Teacher"
}

export const userRoleLabels: Record<UserRole, string> = {
  [UserRole.Student]: "Student",
  [UserRole.Teacher]: "Teacher"
};
