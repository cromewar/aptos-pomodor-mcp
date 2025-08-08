import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type SetBreakDurationArguments = {
  durationSeconds: number;
};

export const setBreakDuration = (args: SetBreakDurationArguments): InputTransactionData => {
  const { durationSeconds } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::set_break_duration`,
      functionArguments: [durationSeconds],
    },
  };
};