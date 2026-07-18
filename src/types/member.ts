import z from "zod";
import type { memberSchema } from "../utils/validators";

export type MemberSchemaType = z.input<typeof memberSchema>;

export interface Member extends MemberSchemaType {
  id: string;
  activeLoans: number;
  joined: Date;
}

export interface MembersResponse {
  members: Member[];
}
