export enum TargetAudience {
  All = "All",
  Student = "Student",
  Teacher = "Teacher"
}

export const targetAudienceLabels: Record<TargetAudience, string> = {
  [TargetAudience.Student]: "Student",
  [TargetAudience.Teacher]: "Teacher",
  [TargetAudience.All]: "All"
};
