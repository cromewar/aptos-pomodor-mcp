import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type InitializeTimerArguments = {};

export const initializeTimer = (args: InitializeTimerArguments): InputTransactionData => {
  const { } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::initialize_timer`,
      functionArguments: [],
    },
  };
};