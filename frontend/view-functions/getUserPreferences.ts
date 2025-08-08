import { aptosClient } from "@/utils/aptosClient";
import { MODULE_ADDRESS } from "@/constants";

export type GetUserPreferencesArguments = {
  userAddr: string;
};

export type UserPreferences = {
  workDuration: number;
  breakDuration: number;
};

export const getUserPreferences = async (args: GetUserPreferencesArguments): Promise<UserPreferences> => {
  const { userAddr } = args;
  
  try {
    const result = await aptosClient().view({
      payload: {
        function: `${MODULE_ADDRESS}::pomodoro::get_user_preferences`,
        functionArguments: [userAddr],
      },
    });
    
    return {
      workDuration: Number(result[0]),
      breakDuration: Number(result[1]),
    };
  } catch (error) {
    console.error("Error fetching user preferences:", error);
    throw error;
  }
};