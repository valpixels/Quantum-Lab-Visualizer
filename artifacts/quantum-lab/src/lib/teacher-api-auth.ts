import { setAuthTokenGetter } from "@workspace/api-client-react";

let teacherApiToken: string | null = null;

setAuthTokenGetter(() => teacherApiToken);

export function setTeacherApiToken(token: string | null): void {
  teacherApiToken = token;
}
