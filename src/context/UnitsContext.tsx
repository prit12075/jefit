"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type UnitSystem = "metric" | "imperial";

interface UnitsContextType {
    unitSystem: UnitSystem;
    setUnitSystem: (s: UnitSystem) => void;
    formatWeight: (kg: number) => string;
    formatHeight: (cm: number) => string;
    convertWeight: (kg: number) => number;
    weightUnit: string;
    heightUnit: string;
}

const UnitsContext = createContext<UnitsContextType | undefined>(undefined);

export function UnitsProvider({ children }: { children: ReactNode }) {
    const [unitSystem, setUnitState] = useState<UnitSystem>("metric");

    useEffect(() => {
        const saved = localStorage.getItem("jefit_units");
        if (saved === "imperial") setUnitState("imperial");
    }, []);

    const setUnitSystem = (s: UnitSystem) => {
        setUnitState(s);
        localStorage.setItem("jefit_units", s);
    };

    const convertWeight = (kg: number): number => {
        return unitSystem === "metric" ? kg : Math.round(kg * 2.20462);
    };

    const formatWeight = (kg: number): string => {
        if (unitSystem === "metric") return `${kg} kg`;
        return `${Math.round(kg * 2.20462)} lbs`;
    };

    const formatHeight = (cm: number): string => {
        if (unitSystem === "metric") return `${cm} cm`;
        const totalInches = Math.round(cm / 2.54);
        const feet = Math.floor(totalInches / 12);
        const inches = totalInches % 12;
        return `${feet}'${inches}"`;
    };

    const weightUnit = unitSystem === "metric" ? "kg" : "lbs";
    const heightUnit = unitSystem === "metric" ? "cm" : "ft";

    return (
        <UnitsContext.Provider value={{ unitSystem, setUnitSystem, formatWeight, formatHeight, convertWeight, weightUnit, heightUnit }}>
            {children}
        </UnitsContext.Provider>
    );
}

export function useUnits() {
    const ctx = useContext(UnitsContext);
    if (!ctx) throw new Error("useUnits must be used within UnitsProvider");
    return ctx;
}
