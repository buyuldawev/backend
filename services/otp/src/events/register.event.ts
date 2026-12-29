import { subscribe } from "@backend/messages";
import { logger } from "@buyuldawevv/logger";
import { otpService } from "../moduls/service.js";

interface IRegisterPayload {
    email: string
}

subscribe<IRegisterPayload>(
    "user.registered",
    async (data) => {
        try {
            logger({ message: data, type: "debug" })
    
            await otpService.sendOtp({email: `${data.email}`});
            
        } catch (error) {
            logger({ message: error, type: "error" });
        }
    }
);