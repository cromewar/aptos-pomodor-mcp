import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type SetWorkDurationArguments = {
  durationSeconds: number;
};

export const setWorkDuration = (args: SetWorkDurationArguments): InputTransactionData => {
  const { durationSeconds } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::pomodoro::set_work_duration`,
      functionArguments: [durationSeconds],
    },
  };
};