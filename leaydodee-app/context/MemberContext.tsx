"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Ticket, MerchItem } from '../types';
import { api } from '../services/api';

export type RegisterData = {
    country: string;
    gender: string;
    birthYear: string;
    interests: string[];
}

interface MemberContextType {
  user: User | null;
  tickets: Ticket[];
  merch: MerchItem[];
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
  addPoints: (amount: number) => void;
}

const MemberContext = createContext<MemberContextType | undefined>(undefined);

export const MemberProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [merch, setMerch] = useState<MerchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const login = async () => {
    setIsLoading(true);
    try {
      const userData = await api.login();
      setUser(userData);
      // Fetch user related data
      const userTickets = await api.getTickets();
      setTickets(userTickets);
      const userMerch = await api.getMerch();
      setMerch(userMerch);
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setTickets([]);
    setMerch([]);
  };

  const register = async () => {
    setIsLoading(true);
    // Simulate registration (ignoring data for now)
    setTimeout(async () => {
        await login(); // Auto login after signup
    }, 1000);
  };

  const addPoints = (amount: number) => {
      if (user) {
          setUser({ ...user, points: user.points + amount });
      }
  }

  return (
    <MemberContext.Provider value={{ user, tickets, merch, isLoading, login, logout, register, addPoints }}>
      {children}
    </MemberContext.Provider>
  );
};

export const useMember = () => {
  const context = useContext(MemberContext);
  if (context === undefined) {
    throw new Error('useMember must be used within a MemberProvider');
  }
  return context;
};
