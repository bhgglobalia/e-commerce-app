import { createContext, useContext, useEffect, useState } from "react";
import { getAllCustomers } from "../api/api";
import { AuthContext } from "./AuthContext";

export interface Customer {
    id: string;
    email: string;
    role: string;
}

interface CustomerContextType {
    customers: Customer[];
    fetchCustomers: () => Promise<void>;
    addCustomer: (customer: Customer) => void;
}

const CustomerContext = createContext<CustomerContextType | undefined>(
    undefined
);

export const CustomerProvider = ({ children }: { children: React.ReactNode }) => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const { user } = useContext(AuthContext);

    const fetchCustomers = async () => {
        if (!user?.token) return;
        const data = await getAllCustomers(user.token);
        setCustomers(data);
    };

    const addCustomer = (customer: Customer) => {
        setCustomers((prev) => [...prev, customer]);
    };

    useEffect(() => {
        fetchCustomers();
    }, [user?.token]);

    return (
        <CustomerContext.Provider value={{ customers, fetchCustomers, addCustomer }}>
            {children}
        </CustomerContext.Provider>
    );
};

export const useCustomers = () => {
    const ctx = useContext(CustomerContext);
    if (!ctx) throw new Error("useCustomers must be used inside CustomerProvider");
    return ctx;
};
