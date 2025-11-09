
import { useState, useEffect } from 'react';
import { SolarSiteData, TreeSiteData, UserData, Transaction, TransactionType } from '../types';

const INITIAL_USER_DATA: UserData = {
  id: 'user-jane-doe-001',
  name: 'Jane Doe',
  solarCredits: 0,
  carbonCredits: 0,
  transactions: [],
};

const useMockDataStream = () => {
  const [solarData, setSolarData] = useState<SolarSiteData>({
    voltage: 11.5,
    current: 1.2,
    temperature: 28.0,
    power: 13.8,
    credits: 0,
  });

  const [treeData, setTreeData] = useState<TreeSiteData>({
    soilMoisture: 65.0,
    co2: 410,
    temperature: 26.5,
    humidity: 55.2,
    credits: 0,
  });
  
  const [userData, setUserData] = useState<UserData>(INITIAL_USER_DATA);

  const addTransaction = (transaction: Transaction) => {
    setUserData(prev => {
        let newSolarCredits = prev.solarCredits;
        let newCarbonCredits = prev.carbonCredits;
        
        // Simple logic: deduct from solar first, then carbon for outgoing transactions
        if (transaction.type === TransactionType.TRANSFER || transaction.type === TransactionType.REDEEM) {
          let amountToDeduct = transaction.amount;
          const solarDeduction = Math.min(amountToDeduct, newSolarCredits);
          newSolarCredits -= solarDeduction;
          amountToDeduct -= solarDeduction;
          
          if (amountToDeduct > 0) {
            newCarbonCredits -= Math.min(amountToDeduct, newCarbonCredits);
          }
        }
        
        return {
            ...prev,
            solarCredits: newSolarCredits,
            carbonCredits: newCarbonCredits,
            transactions: [transaction, ...prev.transactions].slice(0, 10), // Keep last 10
        }
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate Solar Data
      setSolarData(prev => {
        const voltage = 11.0 + Math.random() * 2; // 11-13V
        const current = 1.0 + Math.random() * 0.5; // 1-1.5A
        const power = voltage * current;
        // 1 credit = 1 kWh. We update every 2s. 
        // So, credits per update = (Power / 1000) * (2 / 3600)
        const newCredits = (power / 1000) * (2 / 3600); 
        
        setUserData(userPrev => {
          const updatedSolarCredits = userPrev.solarCredits + newCredits;
          const transaction: Transaction = {
            id: `txn_sol_${Date.now()}`,
            type: TransactionType.EARNED_SOLAR,
            amount: newCredits,
            description: 'Solar generation',
            timestamp: new Date(),
          };
          // Only add transaction periodically to avoid spamming the list
          const shouldAddTransaction = Math.random() > 0.95; 

          return {
            ...userPrev,
            solarCredits: updatedSolarCredits,
            transactions: shouldAddTransaction ? [transaction, ...userPrev.transactions].slice(0,10) : userPrev.transactions,
          };
        });

        return {
          voltage,
          current,
          temperature: 25.0 + Math.random() * 5,
          power,
          credits: prev.credits + newCredits,
        };
      });

      // Simulate Tree Data
      setTreeData(prev => {
        // Assume 1 mature tree sequesters ~25kg CO2/year.
        // 1 carbon credit = 1 tonne (1000kg) CO2.
        // CO2 per second = 25 / (365 * 24 * 3600) kg/s
        // Credits per second = (25/1000) / (365 * 24 * 3600)
        // For a small plantation of say 10 trees, and per 2s interval:
        const baseCreditPerInterval = ((25 / 1000) / (365 * 24 * 3600)) * 10 * 2;
        const soilMoistureFactor = (prev.soilMoisture / 100) * 1.2; // Optimal moisture helps
        const newCredits = baseCreditPerInterval * soilMoistureFactor;

        setUserData(userPrev => {
            const updatedCarbonCredits = userPrev.carbonCredits + newCredits;
            const transaction: Transaction = {
              id: `txn_co2_${Date.now()}`,
              type: TransactionType.EARNED_CARBON,
              amount: newCredits,
              description: 'Carbon sequestration',
              timestamp: new Date(),
            };
            const shouldAddTransaction = Math.random() > 0.95;

            return {
              ...userPrev,
              carbonCredits: updatedCarbonCredits,
              transactions: shouldAddTransaction ? [transaction, ...userPrev.transactions].slice(0,10) : userPrev.transactions,
            };
        });

        return {
          soilMoisture: 60 + Math.random() * 10,
          co2: 405 + Math.random() * 10,
          temperature: 25.0 + Math.random() * 2,
          humidity: 50 + Math.random() * 10,
          credits: prev.credits + newCredits,
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { solarData, treeData, userData, addTransaction };
};

export default useMockDataStream;
