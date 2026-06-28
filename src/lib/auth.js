import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",

            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                },
                password: {
                    label: "Password",
                    type: "password",
                },
            },

            async authorize(credentials) {
                // Check if email and password are provided
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Email and password are required");
                }

                // Find user by email
                const user = await prisma.user.findUnique({
                    where: {
                        email: credentials.email,
                    },
                });

                // User not found
                if (!user) {
                    throw new Error("User not found");
                }

                // Compare entered password with hashed password
                const isPasswordValid = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                // Invalid password
                if (!isPasswordValid) {
                    throw new Error("Invalid password");
                }

                // Return authenticated user
                return {
                    id: user.id.toString(),
                    name: user.name,
                    email: user.email,
                };
            },
        }),
    ],

    // Store session as JWT instead of database session
    session: {
        strategy: "jwt",
    },

    callbacks: {
        // Runs whenever JWT is created or updated
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }

            return token;
        },

        // Runs whenever useSession() or getServerSession() is called
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
            }

            return session;
        },
    },

    // Custom login page (we'll create it later)
    pages: {
        signIn: "/login",
    },

    // Secret used to sign JWTs
    secret: process.env.NEXTAUTH_SECRET,
};