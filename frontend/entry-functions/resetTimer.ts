import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type ResetTimerArguments = {};

export const resetTimer = (args: ResetTimerArguments): InputTransactionData => {
  const { } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::reset_timer`,
      functionArguments: [],
    },
  };
};