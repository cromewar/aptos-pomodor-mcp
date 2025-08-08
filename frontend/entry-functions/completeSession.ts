import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type CompleteSessionArguments = {};

export const completeSession = (args: CompleteSessionArguments): InputTransactionData => {
  const { } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::complete_session`,
      functionArguments: [],
    },
  };
};