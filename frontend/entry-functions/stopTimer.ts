import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type StopTimerArguments = {};

export const stopTimer = (args: StopTimerArguments): InputTransactionData => {
  const { } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::stop_timer`,
      functionArguments: [],
    },
  };
};