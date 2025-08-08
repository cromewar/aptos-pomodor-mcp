import { aptosClient } from "@/utils/aptosClient";
import { MODULE_ADDRESS } from "@/constants";

export type GetTimerStateArguments = {
  userAddr: string;
};

export type TimerState = {
  isRunning: boolean;
  isWorkSession: boolean;
  timeLeft: number;
  completedSessions: number;
  totalWorkTime: number;
};

export const getTimerState = async (args: GetTimerStateArguments): Promise<TimerState> => {
  const { userAddr } = args;
  
  try {
    const result = await aptosClient().view({
      payload: {
        function: `${MODULE_ADDRESS}::pomodoro::get_timer_state`,
        functionArguments: [userAddr],
      },
    });
    
    return {
      isRunning: result[0] as boolean,
      isWorkSession: result[1] as boolean,
      timeLeft: Number(result[2]),
      completedSessions: Number(result[3]),
      totalWorkTime: Number(result[4]),
    };
  } catch (error) {
    console.error("Error fetching timer state:", error);
    throw error;
  }
};