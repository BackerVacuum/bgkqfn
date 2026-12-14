// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { adminFormatsContract } from "@openrift/shared/contracts/admin/formats";
import { implement } from "@orpc/server";

import { requireAuthedUser } from "../../../orpc/base.js";
import type { ApiContext } from "../../../orpc/context.js";

const os = implement(adminFormatsContract).$context<ApiContext>().use(requireAuthedUser);

export const adminFormatsRouter = {
  list: os.list.handler(async ({ context }) => {
    const { cardBans } = context.repos;
    const formats = await cardBans.listFormats();
    return { formats };
  }),
};
