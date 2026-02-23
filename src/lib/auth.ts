/**
 * Mock Auth State
 * In production, replace with NextAuth / Supabase Auth / etc.
 */

import { getSellerByEmail, addSeller, type Seller } from "./mock-db";

let currentSeller: Seller | null = null;

export function login(email: string): Seller | null {
    const seller = getSellerByEmail(email);
    if (seller) {
        currentSeller = seller;
        return seller;
    }
    return null;
}

export function signup(data: Omit<Seller, "id" | "joinedAt">): Seller {
    const seller = addSeller(data);
    currentSeller = seller;
    return seller;
}

export function logout(): void {
    currentSeller = null;
}

export function getCurrentSeller(): Seller | null {
    return currentSeller;
}

export function isLoggedIn(): boolean {
    return currentSeller !== null;
}
