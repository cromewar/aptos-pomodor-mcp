import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type StartTimerArguments = {};

export const startTimer = (args: StartTimerArguments): InputTransactionData => {
  const { } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::start_timer`,
      functionArguments: [],
    },
  };
};