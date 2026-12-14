// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** Rejects a mutation the user backed out of in a confirm prompt; nothing reports or toasts it. */
export class UserDeclinedError extends Error {
  constructor() {
    super("Declined");
    this.name = "UserDeclinedError";
  }
}
