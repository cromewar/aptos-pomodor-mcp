import { aptosClient } from "@/utils/aptosClient";
import { MODULE_ADDRESS } from "@/constants";

export type TimerExistsArguments = {
  userAddr: string;
};

export const timerExists = async (args: TimerExistsArguments): Promise<boolean> => {
  const { userAddr } = args;
  
  try {
    const result = await aptosClient().view({
      payload: {
        function: `${MODULE_ADDRESS}::pomodoro::timer_exists`,
        functionArguments: [userAddr],
      },
    });
    
    return result[0] as boolean;
  } catch (error) {
    console.error("Error checking if timer exists:", error);
    return false;
  }
};