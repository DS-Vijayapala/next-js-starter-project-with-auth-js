import NextAuth from "next-auth"
import {
    DEFAULT_LOGIN_REDIRECT,
    apiAuthPrefix,
    authRoutes,
    protectedRoutes,
    publicRoutes

} from '@/route'
import authConfig from "./auth.config"


const { auth } = NextAuth(authConfig)

export default auth((req) => {

    const { nextUrl } = req

    const isLoggedIn = !!req.auth

    const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix)

    const isPublicRoute = publicRoutes.includes(nextUrl.pathname)

    const isAuthRoute = authRoutes.includes(nextUrl.pathname)

    const isProtectedRoute = protectedRoutes.includes(nextUrl.pathname)

    // Allow NextAuth API routes always

    if (isApiAuthRoute) return null

    // If user is logged in and tries to access an auth page (like sign-in), redirect them

    if (isAuthRoute && isLoggedIn) {

        return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl))

    }

    // If NOT logged in and tries to access a protected route → redirect to sign-in

    if (!isLoggedIn && isProtectedRoute) {

        return Response.redirect(new URL("/auth/sign-in", nextUrl))

    }

    // If route is public (like "/"), do nothing — just allow access

    return null

})

export const config = {

    matcher: [
        "/((?!.*\\..*|_next).*)",
        "/",
        "/(api|trpc)(.*)"
    ],

}