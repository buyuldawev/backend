import { broker } from "@backend/messages";
import { logger } from "@buyuldawevv/logger";
import { User, UserModel } from "../model/user.model.js";

interface IRegister {
    phone_number?: string;
    pid?: string;
    email?: string;
}

class AuthService {
    async register(data: IRegister) {
        logger({ message: `User registered information: ${data}`, type: "debug" })
        // Validate identifiers
        const hasIdentifier = Object.values(data).some(
            value => value !== undefined && value !== null && value !== ""
        );

        if (!hasIdentifier) {
            throw new Error("At least one identifier is required");
        }

        // Create user
        const user = await UserModel.create(data);

        broker.publish(
            "user.created",
            new TextEncoder().encode(
                JSON.stringify({
                    userId: "123",
                    name: "Ali",
                })
            )
        );
        return user;
    }

    async checkme(data: Partial<User>) {
        const filter = Object.fromEntries(
            Object.entries(data).filter(
                ([_, value]) =>
                    value !== undefined &&
                    value !== null &&
                    value !== ""
            )
        );

        if (!Object.keys(filter).length) {
            throw new Error("Identifier is required");
        }

        const exist = await UserModel.findOne(filter);

        return !!exist
        // return Boolean(await UserModel.exists({
        //     $or: Object.entries(filter).map(([key, value]) => ({
        //         [key]: value
        //     }))
        // }));
    }
}

export const authService = new AuthService();